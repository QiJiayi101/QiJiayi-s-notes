# Cpp

- [第一周](#第一周)
- [第二周](#第二周)
- [第三周](#第三周)
- [第四周](#第四周)
- [第五周](#第五周)
***
## 第四周
### 1. **private and public**
- 推荐将variable设置为private,将function设为public,只通过function访问variable
### 2. **OPP Characteristics**
- Everything is an object.
- A program is a bunch of objects telling each other what to do by sending messages
- Every object has a type(Class)
- All objects of a particular type(Class) can receive the same messages
### 3.**Defination of a Class**
1. 通常将Class的定义封装在一个.cpp文件中,将Class的声明放在另一个.h文件中.
2. 在.cpp文件中需要include这个.h文件,因为编译时需要知道类的结构

  > [!tip] 头文件查找路径
  >
  >include时" "表示现在当前文件夹寻找,没找到再按照系统或编译器指定的标准路径中查找,通常用于包括用户自定义的头文件
  >include时< >直接在系统或编译器预定义的标准库路径中查找,通常用于包含标准库头文件或第三方库头文件
1. 当在声明中直接定义了函数,文件名可为.hpp(将.h与.cpp结合到了一起)
2. ==不要在.h中进行任何的定义工作,因为.h文件作为头文件会被经常引用,将定义放在其中很容易发生重定义的错误==
3. 避免重定义,可以使用`#ifndef #define #endif`或者`#pragma once`
### 4. **This**
- `this`是一个隐含的指针,指向当前类类型.它在类的非静态成员函数中自动可用,用于访问调用该成员函数的对象.
- 用法:
    - 区别成员变量与函数
    ```cpp
    class Person {
    private:
        string name;
        int age;
    
    public:
        Person(string name, int age)    {
            this->name = name;  // this->name 是成员变量，name 是参数
            this->age = age;
        }
    };
    ```
    - 返回对象本身
    - 在成员函数中传递当前对象
### 5. **Compilation unit(编译单元)**
- The compiler sees only one .cpp file, and generates one .obj file
- The linker lins all .obj files into one executable file
### 6. **MakeFile**
### 7. **编译器命令行指令**
- `-c`只编译不链接(生成`.o`文件)
- `-o`指定输出文件名
***
## 第五周
### <center>**Object Interface**</center>

### 1. **Encapsulation 封装**
- Bundle data and methods dealing with these data together in an object
- Hide the data and detail
### 2. **Abstract**
- ignore details of parts to focus attention on a higher level of a problem
- ==Modularization 模块化== 
### 3. **C'tor and D'tor 构造与解构函数**
    C++没有垃圾回收机制,所有的资源必须手动释放
1. Constructor
    - 一种特殊的成员函数,在对象被创建时会自动调用，无返回类型
    ```cpp
    class MyClass {
    public:
        // 构造函数：与类同名，无返回类型
        MyClass() {
            // 初始化代码
        }
    };
    ```
        - the constructor can have arguments to allow you to specify how an object is created, give it initialization value, and son on.
    - The name of the constructor is tha same as the name of the class
    - 在定义拷贝构造函数时必须传递引用,而不能传递值,这会导致反复调用拷贝构造函数,最终导致栈溢出
2. Destructor
   - is named after the name of the class with a `~`.
   - The destructor never has any arguments.
   - The destructor is called automatically by the compiler when the object goes out of scope

> [!note] 补充说明
>
> 当用户未去显式地定义构造函数与析构函数时编译器会自动添加无参的构造函数与析构函数

> [!warning] 默认构造函数的生成条件
>
> 当我们定义了带参的构造函数后, 编译器不会自动添加无参的构造函数
3. 常见问题
    - crosses initialization
    ```cpp
    if( ){
        goto jump0;
    }
    X x1;
    jump0:
    ```
    满足if的条件时, 会跳到jump0去执行,这样x1就未被声明,但在scope结束时,程序会去调用其析构函数,这样就发生了错误
### 4. **Initializer list**
```cpp
Point(float xa, float ya):y(ya),x(xa){}
```
- Order of initialization is order of declaration
- Destroyed in the reverse order
### 5. **Function overloading**
- Same functions with different arguments list.
***
## 第七周
### 1. **Const member functions**
```cpp
int Date::get_day() const{      //承诺只读取object中的变量而不做修改
    return day;
}
```
### 2. **inline functions**
1. 在编译时将函数调用替换为函数体本身,从而比卖你函数调用的栈帧开销(如压栈,跳转,返回等)
2. 对小函数来说,函数调用的开销可能"得不偿失"
```cpp
//调用前
int result = max(10,20);
//调用inline function
int result = (10>20)?10:20;
```
3. `inline`函数允许多次定义,只要每个定义完全相同

> [!tip] 理解与方法
>
> 与宏相比inline functions更安全可靠
> a.inline函数会进行强类型检查,而宏不会对参数类型进行检查
> b.宏中参数可能被多次求值,而inline中参数只计算一次
```cpp
#define SQUARE(x) ((x)*(x))
inline int square(int x){
    return x*x;
}
```
### 3. **传参与返回参数**
- way in
    - `void f(Student i);` a new object is to be created in f
    - `void f(Student *p)` better with const if no intend to modify the object
    - `void f(Student &i)` better with const if no intend to modify the object
- way out
    - `Student f` safe
    - `Student* f()` `Student& f()` unsafe
### 4. **Composition and Inheritance**
- Composition: construct new object with existing object 
- Inheritance: 

## 第八周
### 1. **访问权限**
- public
    - 完全公开
- protected
    - 对家族开放, 对家族外部不开放
    - 继承了这个基类的子类都可以访问这个variable与function(友类也可以访问)
- private
    - 只有自己和友类可以访问
- ==Friends==
    - 不止可以定义类,也可以定义友函数

> [!info] class 与 struct 的默认权限
>
> **class and struct**
> - **class** 默认为private
> - **struct** 默认为public
- 继承方式:
    - Public: `class Derived: public Base`
    - Protected: `class Derived: protected Base`
    - Private: `class Derived: private Base`
***
## 第九周
### 1. **Polymorphism 多态**
- 虚函数
    - 关键字 `virtual`
