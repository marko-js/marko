// template.marko
_shells({
	a: "a !a1;D bD b lD l ;<main><select></select><select id=plain><option value=a>A</option><option value=b>B</option></select><em> </em><button>+</button></main>",
	a0: "a0; D ;<option> </option>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_options = _write_guard($scope0_reason, 1), $wg__input_pick = _write_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main>");
	_attr_select_value($scope0_id, "a", input.picked, 0, () => {
		_html("<select>");
		_for_of(input.options, (o) => {
			const $scope1_id = _scope_id();
			_html(`<option${_attr_option_value(o.value, $scope1_id, "a", $scope0_reason, 1)}>${_text_mark($scope1_id, "b", o.label, $wg__input_options, $scope0_reason, 1)}</option>${_el_mark($scope1_id, "a", $wg__input_options)}`);
			_scope($scope1_id, {});
		}, (o) => o.id, $scope0_id, "a", 1, 1, 1, 0, 0, "a0", $scope0_reason, 1);
		_html("</select>");
	}, 1, $scope0_reason, 0);
	_html(`${_el_mark($scope0_id, "a")}<select id=plain><option${_attr_option_value("a")}${_attr("selected", input.pick === "a", $scope0_id, "b", $scope0_reason, 2)}>A</option>${_el_mark($scope0_id, "b", $wg__input_pick)}<option${_attr_option_value("b")}${_attr("selected", input.pick === "b", $scope0_id, "c", $scope0_reason, 2)}>B</option>${_el_mark($scope0_id, "c", $wg__input_pick)}</select><em>${_text_mark($scope0_id, "d", count)}</em><button>+</button>${_el_mark($scope0_id, "e")}</main>`);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", count);
	_scope($scope0_id, { k: count });
}, 1);
