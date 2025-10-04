import React from 'react';

export default function About() {
    return (
        <div className="py-16 bg-white">
            <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
                <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                    <div className="md:5/12 lg:w-5/12">
                        <img
                            src="https://media.istockphoto.com/id/1409520341/photo/group-of-young-people-discussing-in-the-co-working-office.jpg?s=1024x1024&w=is&k=20&c=vo4AebkXvy5rMGm5WwOSg8H9dPTXFuuAg0RnRGm6kK8="
                            alt="image"
                        />
                    </div>
                    <div className="md:7/12 lg:w-6/12">
                        <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
    About Us
</h2>

                        <p className="mt-6 text-gray-600">
    In today’s digital world, your professional identity lives across multiple platforms — LinkedIn for career achievements and GitHub for coding projects. We created ProSync to bring all your key professional details together in one clean, compact view.
</p>
<p className="mt-4 text-gray-600">
    Our mission is to help professionals and developers showcase their expertise instantly, without the hassle of sharing multiple links. Whether you’re networking, applying for jobs, or collaborating on projects, your profile card makes a strong first impression.
</p>
                    </div>
                </div>
            </div>
        </div>
    );
}