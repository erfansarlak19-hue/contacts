import { url } from "../../constant/constant";
import { El } from "../utils/el";

export function contact() {
	return El({
		element: "div",
		className: "w-full h-screen grid place-items-center bg-[#E7ECF8] ",
		children: [
			El({
				element: "div",
				className:
					"w-[60%] overflow-auto bg-white flex flex-col rounded-2xl shadow-xl p-6 gap-4",
				children: [
					El({
						element: "div",
						className: "flex flex-row-reverse justify-center p-6",
						children: [
							El({
								element: "h1",
								innerText: "دفترچه تلفن",
								className: "text-2xl",
							}),
							El({
								element: "span",
								innerText: "📞",
								className: "text-2xl",
							}),
						],
					}),
					El({
						element: "input",
						placeholder: "نام و نام خانوادگی",
						className:
							"border border-gray-600 outline-none p-2 rounded-md bg-[#F7FBFC]",
						type: "text",
					}),
					El({
						element: "input",
						placeholder: "شماره تماس",
						className:
							"border border-gray-600 outline-none p-2 rounded-md bg-[#F7FBFC]",
						type: "text",
					}),
					El({
						element: "button",
						innerText: "افزودن مخاطب",
						className:
							"border border-gray-600 outline-none p-2 rounded-md bg-[#F7FBFC]",
						className: "bg-[#3B7DF3] rounded-md p-2 text-amber-50",
					}),
					El({
						element: "div",
						className: "w-full h-[250px] flex flex-col",
						children: [
							El({
								element: "div",
								className: "bg-[#F7FBFC] flex justify-between p-2 ",
								children: [
									El({
										element: "span",
										innerText: "نام",
									}),
									El({
										element: "span",
										innerText: "شماره",
									}),
									El({
										element: "span",
										className: "ml-30",
										innerText: "عملیات",
									}),
								],
							}),
							El({
								element: "div",
								id: "data-user",
								innerText: "is loading",
								className: "flex flex-col overflow-auto gap-3 mt-3",
								children: [],
							}),
						],
					}),
				],
			}),
		],
	});
}

const arr = [];
async function getUser() {
	const user = await fetch(url);
	const userData = await user.json();
	arr.push(...userData);
	const data = document.getElementById("data-user");
	data.innerText = "";
	arr.forEach((item) => {
		data.append(
			El({
				element: "div",
				className: "flex justify-between",
				children: [
					El({
						element: "div",
						className: "flex gap-15",
						children: [
							El({
								element: "p",
								innerText: item.name,
							}),
							El({
								element: "p",
								innerText: item.number,
							}),
						],
					}),
					El({
						element: "div",
						className: "flex justify-around gap-10",
						children: [
							El({
								element: "button",
								className: "bg-[#F7FBFC] p-1  rounded-md",
								innerText: "✏️ویرایش",
							}),
							El({
								element: "button",
								className: "bg-[#F7FBFC] p-1  rounded-md",
								innerText: "🗑️حذف",
							}),
						],
					}),
				],
			})
		);
	});
}
getUser();
