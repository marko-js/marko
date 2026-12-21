// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a2: "a2 !a1; D lD ;<button> </button><output> </output>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let quantity = 1;
			let field = quantity;
			_html(`<button>${_text_mark($scope1_id, "b", field, 1, 0, 0)}</button>${_el_mark($scope1_id, "a")}<output>${_text_mark($scope1_id, "c", quantity, 1, 0, 0)}</output>`);
			_script($scope1_id, "a1");
			_patch_write($scope1_id, "we", field, 1);
			const $fieldChange = _resume_scoped(function(next) {
				quantity = Math.min(next, 2);
			}, "a0", $scope1_id) || void 0;
			_patch_bind($scope1_id, "wf", $fieldChange, 0, 0);
			_scope($scope1_id, {
				e: field,
				f: $fieldChange
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
