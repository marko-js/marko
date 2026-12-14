// template.marko
const $template = "<em> </em><button class=toggle>+</button>";
const $walks = "D l b";
const $setup = [["__tests__/template.marko_0_x#2_fmt#3/setup"], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko __tests__/template.marko_0_x#2_fmt#3/setup!__tests__/template.marko_0;D l ;<em> </em><button class=toggle>+</button>" });
function $fmt(b) {
	return b + "km";
}
_resume("__tests__/template.marko_0/fmt", $fmt);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let x = 1;
	const fmt = $fmt;
	_html(`<em>${_text_mark($scope0_id, "#text/0", fmt($global$1.brand) + x)}</em><button class=toggle>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_fill_global_subscribe("__tests__/template.marko_0_x#2_fmt#3_$global_brand#6", $scope0_id, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_write($scope0_id, "PatchWrite:fmt", fmt, 1);
	_patch_let($scope0_id, "__tests__/template.marko_0_x#2/fill", x);
	_scope($scope0_id, {
		x,
		fmt
	}, "__tests__/template.marko", 0, {
		x: "1:6",
		fmt: "2:8"
	});
}, 1);
