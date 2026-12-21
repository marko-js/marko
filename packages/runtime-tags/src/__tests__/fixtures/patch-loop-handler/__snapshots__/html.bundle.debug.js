// template.marko
const $template = "<main><ul></ul><button class=add>+</button></main>";
const $walks = "D b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D b ;<main><ul></ul><button class=add>+</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let items = ["a"];
	_html("<main><ul>");
	_for_of(items, (item, i) => {
		const $scope1_id = _scope_id();
		_html(`<li>${_text_mark($scope1_id, "#text/0", item)}<button>x</button>${_el_mark($scope1_id, "#button/1")}</li>`);
		_script($scope1_id, "__tests__/template.marko/effect#1");
		_scope($scope1_id, { "#LoopKey": i }, "__tests__/template.marko", "4:6", { "#LoopKey": "4:16" });
	}, 0, $scope0_id, "#ul/0", 1, 1, 1, "</ul>", 1);
	_html(`<button class=add>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/items#2", items);
	_scope($scope0_id, { items }, "__tests__/template.marko", 0, { items: "1:6" });
}, 1);
