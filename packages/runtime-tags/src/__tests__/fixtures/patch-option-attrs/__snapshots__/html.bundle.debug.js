// template.marko
const $template = "<main><select></select><select id=plain><option value=a>A</option><option value=b>B</option></select><em> </em><button>+</button></main>";
const $walks = "D bD b lD l l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D bD b lD l ;<main><select></select><select id=plain><option value=a>A</option><option value=b>B</option></select><em> </em><button>+</button></main>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2; D ;<option> </option>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_options = _write_guard($scope0_reason, 1), $wg__input_pick = _write_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main>");
	_attr_select_value($scope0_id, "#select/0", input.picked, 0, () => {
		_html("<select>");
		_for_of(input.options, (o) => {
			const $scope1_id = _scope_id();
			_html(`<option${_attr_option_value(o.value, $scope1_id, "#option/0", $scope0_reason, 1)}>${_text_mark($scope1_id, "#text/1", o.label, $wg__input_options, $scope0_reason, 1)}</option>${_el_mark($scope1_id, "#option/0", $wg__input_options)}`);
			_scope($scope1_id, {}, "__tests__/template.marko", "4:6");
		}, (o) => o.id, $scope0_id, "#select/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#2", $scope0_reason, 1);
		_html("</select>");
	}, 1, $scope0_reason, 0);
	_html(`${_el_mark($scope0_id, "#select/0")}<select id=plain><option${_attr_option_value("a")}${_attr("selected", input.pick === "a", $scope0_id, "#option/1", $scope0_reason, 2)}>A</option>${_el_mark($scope0_id, "#option/1", $wg__input_pick)}<option${_attr_option_value("b")}${_attr("selected", input.pick === "b", $scope0_id, "#option/2", $scope0_reason, 2)}>B</option>${_el_mark($scope0_id, "#option/2", $wg__input_pick)}</select><em>${_text_mark($scope0_id, "#text/3", count)}</em><button>+</button>${_el_mark($scope0_id, "#button/4")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
