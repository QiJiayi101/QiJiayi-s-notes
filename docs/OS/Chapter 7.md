## Deadlocks

```table-of-contents
```

## 1. The Deadlock Problem

**Deadlock (死锁)**: 一组被阻塞的进程, 每个进程都持有资源并等待获取另一个由该组中其他进程持有的资源

> [!info] 死锁
>
> 指多个进程因竞争共享资源而造成相互等待的一种僵局, 若无外力作用, 这些进程都将永远不能再向前推进

例:
- 系统有 2 个磁盘驱动器, P1 和 P2 各持有一个, 且各自还需要另一个
- 信号量 A、B 初值为 1: P0 执行 `wait(A); wait(B);`, P1 执行 `wait(B); wait(A);` → 互相等待

**Bridge Crossing Example (过桥类比)**:
- 桥上单车道的每一段可视为一个资源
- 死锁发生时可通过一辆车倒退解决 (**preempt resources and rollback**, 抢占资源并回滚), 可能需要多辆车倒退
- **Starvation 可能发生**

## 2. System Model

- 资源类型 `R_1, R_2, ..., R_m` (CPU cycles、memory space、I/O devices 等)
- 每种资源类型 `R_i` 有 `W_i` 个实例 (instances)
- 进程使用资源的三个步骤:
	1. **request (请求)**
	2. **use (使用)**
	3. **release (释放)**

## 3. Deadlock Characterization

死锁产生需**四个必要条件同时成立**:

1. **Mutual Exclusion (互斥条件)**: 一次只有一个进程能使用某资源
2. **Hold and Wait (请求并保持条件)**: 进程持有至少一个资源, 同时等待获取其他进程持有的额外资源
3. **No Preemption (不剥夺条件)**: 资源只能由持有它的进程在完成任务后**主动释放**
4. **Circular Wait (循环等待/环路等待条件)**: 存在等待进程集合 {P_0, P_1, ..., P_n}, P_0 等待 P_1 持有的资源, P_1 等待 P_2 持有的资源, ..., P_n 等待 P_0 持有的资源

### 3.1 Resource-Allocation Graph (资源分配图)

- 顶点集合 V 分为两类: P = {P_1, ..., P_n} (所有进程)、R = {R_1, ..., R_m} (所有资源类型)
- **request edge (请求边)**: P_i → R_j (进程请求资源)
- **assignment edge (分配边)**: R_j → P_i (资源已分配给进程)

图表示法: 进程为圆圈; 资源类型为方框, 内含圆点表示实例

**图与死锁的关系 (Basic Facts)**:
- 图中**无环** → 无死锁
- 图中**有环**:
	- 若每类资源只有**一个实例** → **必有死锁**
	- 若每类资源有**多个实例** → **可能**死锁

## 4. Methods for Handling Deadlocks

1. **确保系统永不进入死锁状态**
	---- 死锁预防 (Prevention)、死锁避免 (Avoidance)
2. **允许系统进入死锁状态, 然后恢复**
	---- 死锁检测 (Detection)、死锁解除 (Recovery)
3. **忽略问题, 假装死锁从不发生**
	---- **鸵鸟算法 (Ostrich Algorithm)**, 大多数操作系统采用 (UNIX、Linux、Windows)

## 5. Deadlock Prevention (死锁预防)

> [!tip] 死锁预防
>
> 思路: **破坏产生死锁的四个必要条件之一**, 防止死锁发生 (静态策略)

### 5.1 破坏 Mutual Exclusion

- 互斥只对**非共享 (nonsharable)** 资源必须; **sharable 资源**无需互斥 (如只读文件)
- 缺点: 很多资源本身不可共享, 该条件无法破坏

### 5.2 破坏 Hold and Wait

- 保证进程**请求资源时不持有任何其他资源**:
	- 方案一: 进程开始执行前**一次性申请全部**资源
	- 方案二: 只允许进程在**不持有资源时**才能请求资源 (申请新资源前先释放已有资源)
- 缺点: **资源利用率低**; 可能饥饿

	> [!example] 示例
	>
	> 例: 进程要从 DVD 拷数据到磁盘文件、排序、再打印 —— 一开始就占用打印机会长时间闲置

### 5.3 破坏 No Preemption

- 若进程持有资源并申请新资源得不到立即满足, 则**释放其当前持有的所有资源** (被抢占资源加入其等待列表)
- 进程只有在能**同时重新获得旧资源和新资源**时才重启

### 5.4 破坏 Circular Wait

- 对所有资源类型施加**全序 (total ordering)**, 要求每个进程按**编号递增**的顺序申请资源

	> [!example] 示例
	>
	> 例: F(tape drive) = 1, F(disk drive) = 5, F(printer) = 12

## 6. Deadlock Avoidance (死锁避免)

> [!tip] 死锁避免
>
> 思路: 通过**动态检测资源分配的安全性**, 确保系统不会进入不安全状态

- 需要系统有**额外的先验 (a priori) 信息**: 最简单有用的模型要求每个进程**事先声明**其对每类资源的最大需求
- 死锁避免算法动态检查**资源分配状态** (由 Available、Allocation、进程最大需求定义), 确保永远不会出现 circular wait

### 6.1 Safe State (安全状态)

系统处于**安全状态** ⟺ 存在所有进程的序列 ⟨P_1, P_2, ..., P_n⟩ (**安全序列**), 使得对每个 P_i, 其尚可请求的资源都能由 **当前可用资源 + 前面 P_j (j < i) 持有的资源** 满足

即: P_i 需要的资源若不能立即满足, 可等待所有 P_j 完成; P_j 完成后释放资源, P_i 得以执行、释放资源并终止, 依此类推

**Basic Facts**:
- 系统处于**安全状态** → 必无死锁
- 系统处于**不安全状态** → **可能**死锁 (不是必然)
- 死锁发生 → 一定处于不安全状态
- 避免死锁 ⟺ **保证系统永不进入不安全状态**

例: P1/P2/P3 最大需求 10/4/9, 已分配 5/2/2, 可用 3
- 还需 5/2/7 → 存在安全序列 ⟨P2, P1, P3⟩, 安全状态
- 若 P3 申请 1 个资源 (可用 3→2, P3 已分配 3, 还需 6) → 不存在安全序列, 进入不安全状态

### 6.2 Avoidance Algorithms

- 每类资源**单实例**: 使用 **resource-allocation graph** 算法
- 每类资源**多实例**: 使用 **banker's algorithm (银行家算法)**

### 6.3 Resource-Allocation Graph Algorithm (单实例)

- **Claim edge (申请边)** P_i → R_j: 进程 P_i **可能**请求资源 R_j, 用**虚线**表示
- 资源须**预先声明** (claimed a priori)
- 边的转换: claim edge → (进程请求时) request edge → (分配时) assignment edge → (释放时) 回到 claim edge
- **分配条件**: 将 request edge 转换为 assignment edge **不会在图中形成环** 时才可分配 (无环 ⟺ 安全)

### 6.4 Banker's Algorithm (银行家算法)

> [!example] 示例
>
> Dijkstra 1965 年为 T.H.E 系统设计; 借鉴银行借贷系统的分配策略
>
> 例: 银行家有 10 万贷款, P/Q/R 分别需要 8/3/9 万, P 已贷到 4 万:
> (1) Q 申请 2 万 → 满足后存在安全序列 ⟨P,Q,R⟩ / ⟨Q,P,R⟩, 可批准
> (2) R 申请 4 万 → 满足后不存在安全序列, 拒绝

**假设**:
- 多实例资源
- 每个进程必须**事先声明最大需求**
- 进程请求资源时可能要等待
- 进程获得所有资源后须在**有限时间内归还**

**数据结构** (n 个进程, m 种资源类型):
- **Available**: 长度 m 的向量; Available[j] = k 表示 R_j 有 k 个可用实例
- **Max**: n×m 矩阵; Max[i,j] = k 表示 P_i 对 R_j 的最大需求为 k
- **Allocation**: n×m 矩阵; Allocation[i,j] = k 表示 P_i 当前被分配 k 个 R_j
- **Need**: n×m 矩阵; **Need[i,j] = Max[i,j] − Allocation[i,j]**

#### Safety Algorithm (安全性算法)

1. Work = Available; Finish[i] = false (对所有 i)
2. 找 i 满足: (a) Finish[i] == false 且 (b) Need_i ≤ Work; 若不存在, 转 4
3. Work = Work + Allocation_i; Finish[i] = true; 回到 2
4. 若**所有** Finish[i] == true → 系统处于安全状态

#### Resource-Request Algorithm (进程 P_i 的请求算法)

Request_i = P_i 的请求向量:

1. 若 Request_i ≤ Need_i → 转 2; 否则报错 (超出最大声明)
2. 若 Request_i ≤ Available → 转 3; 否则 P_i 必须等待
3. **试探性分配**: Available = Available − Request_i; Allocation_i += Request_i; Need_i −= Request_i
	- 执行安全性算法: **安全** → 正式分配给 P_i; **不安全** → P_i 等待, **恢复**原资源分配状态

#### Example

5 个进程 P0-P4, 3 类资源 A(10) B(5) C(7)。T0 时刻:

| | Allocation (ABC) | Max (ABC) | Available (ABC) |
| --- | --- | --- | --- |
| P0 | 0 1 0 | 7 5 3 | 3 3 2 |
| P1 | 2 0 0 | 3 2 2 | |
| P2 | 3 0 2 | 9 0 2 | |
| P3 | 2 1 1 | 2 2 2 | |
| P4 | 0 0 2 | 4 3 3 | |

Need = Max − Allocation; Work 从 (3,3,2) 起依次累加: 5 3 2 → 7 4 3 → 7 4 5 → 7 5 5
→ 安全序列 ⟨P1, P3, P4, P0, P2⟩, 系统处于安全状态

**P1 请求 (1,0,2)**: ≤ Need 且 ≤ Available, 试探分配后 Available = (2,3,0), 执行安全性算法仍有安全序列 ⟨P1, P3, P4, P0, P2⟩ → **批准**

> [!question] 银行家算法练习
>
> 新状态下思考: P4 请求 (3,3,0) 能否批准? P0 请求 (0,2,0) 能否批准? (练习)

## 7. Deadlock Detection (死锁检测)

> [!tip] 死锁检测
>
> 思路: 允许系统进入死锁状态 → **检测算法**判断 + **恢复方案**

### 7.1 单实例: Wait-for Graph (等待图)

- 从 resource-allocation graph 中**删除资源结点**, 只保留进程: P_i → P_j 当且仅当 P_i 在等待 P_j
- 周期性运行**找环算法**: 有环 ⟺ 存在死锁; 算法复杂度 O(n²)

### 7.2 多实例: Detection Algorithm

数据结构: Available 向量、Allocation 矩阵、**Request 矩阵** (当前请求)

1. Work = Available; 若 Allocation_i ≠ 0 则 Finish[i] = false, 否则 = true
2. 找 i 满足: (a) Finish[i] == false 且 (b) Request_i ≤ Work; 若不存在, 转 4
3. Work = Work + Allocation_i; Finish[i] = true; 回到 2
4. 若**存在** Finish[i] == false → 系统处于死锁状态, 且这些 P_i 就是**死锁进程**

算法复杂度 O(m × n²)

**Example**: P0-P4, 资源 A(7) B(2) C(6):
- T0 时刻: 序列 ⟨P0, P2, P3, P1, P4⟩ 使所有 Finish[i] = true → 无死锁
- 若 P2 再申请 1 个 C: 只能回收 P0 的资源, 不足以满足其他进程 → **P1, P2, P3, P4 死锁**

### 7.3 完全可化简图 (Completely Reducible Graph)

- 能消去图中**所有边**则称为可完全化简图
- 步骤: 找一个**既不阻塞又非独立**的进程结点 P_i → 顺利情况下分配资源让其完成, 消去其所有边 (变孤立点) → 循环直至消去所有边 → 无死锁

### 7.4 Detection-Algorithm Usage

何时/多久调用一次检测算法, 取决于:
- 死锁发生的频率
- 需要回滚的进程数 (每个不相交的环一个)
- 若任意时刻才调用, 图中可能已有大量环, 无法判断是哪些死锁进程"引起"的死锁

## 8. Recovery from Deadlock (死锁解除)

**恢复方法**:
- **资源剥夺法**: 挂起部分进程, 剥夺其资源
- **撤销进程法**: 撤销部分 (或全部) 进程, 释放资源
- **进程回退法**: 让一个或多个进程**回退**到足以避免死锁的地步 (需设置还原点), 释放中间资源

**victim 的选择依据**: 进程优先级、已执行时间、剩余时间、已用资源、还需资源、交互还是批处理等

### 8.1 Process Termination (终止进程)

两种方式:
- **Abort all deadlocked processes**: 终止所有死锁进程
- **Abort one process at a time**: 一次终止一个, 直到死锁环消除

选择终止顺序的考量: 进程优先级 / 已计算时长和距完成的时长 / 已用资源 / 完成所需资源 / 需要终止的进程数 / 交互还是批处理

### 8.2 Resource Preemption (资源抢占)

从进程中逐步抢占资源给其他进程, 三个问题:
- **Selecting a victim (选择牺牲者)**: 最小化代价
- **Rollback (回滚)**: 回到某个安全状态并从该状态重启进程
- **Starvation (饥饿)**: 同一进程可能总被选为牺牲者 → 将回滚次数纳入代价因子
