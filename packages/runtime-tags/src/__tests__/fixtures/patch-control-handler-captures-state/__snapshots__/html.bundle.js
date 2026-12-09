// template.marko
_shells({
	a: "a !a3;D%bD l ;<main><!><em> </em><button>s</button></main>",
	a2: "a2 a6 a7!a1; ;<input>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let v = "";
	let suffix = "!";
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<input${_attr_input_value($scope1_id, "a", v, _resume_scoped(function(x) {
				v = x + suffix;
			}, "a0", $scope1_id))}>${_el_mark($scope1_id, "a")}`);
			_script($scope1_id, "a1");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	_html(`<em>${_text_mark($scope0_id, "b", v)}</em><button>s</button>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a4", v);
	_patch_let($scope0_id, "a5", suffix);
	_scope($scope0_id, {
		g: v,
		h: suffix
	});
}, 1);
