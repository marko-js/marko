// template.marko
const $template = "<main><button> </button><div class=fixed> </div></main>";
const $walks = "D D l D m";
const $setup = [[], [
	"__tests__/template.marko_0_input_box#7",
	"__tests__/template.marko_0_input_attrs#6",
	"__tests__/template.marko_0"
]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0_input_box#7 __tests__/template.marko_0_input_attrs#6 __tests__/template.marko_0;D D l D ;<main><button> </button><div class=fixed> </div></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<main><button${_attrs_partial(input.attrs, { "on-click": 1 }, "#button/0", $scope0_id, "button", 0, $scope0_reason, 0)}>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}<div class=fixed${_attrs_partial(input.box, { class: 1 }, "#div/2", $scope0_id, "div", 0, $scope0_reason, 1)}>${_text_mark($scope0_id, "#text/3", input.label, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</div>${_el_mark($scope0_id, "#div/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko_0_input_box#7");
	_script($scope0_id, "__tests__/template.marko_0_input_attrs#6");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#9/fill", count);
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, {
		count: "1:6",
		"EventAttributes:#button/0": ["...input.attrs", "3:14"],
		"EventAttributes:#div/2": ["...input.box", "4:11"]
	});
}, 1);
