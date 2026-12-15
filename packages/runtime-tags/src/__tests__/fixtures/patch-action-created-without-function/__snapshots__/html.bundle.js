// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a2: "a2 !a1; D ;<button> </button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let [busy, pending] = _action($scope1_id, "a0");
			_html(`<button>${_text_mark($scope1_id, "b", pending ? "busy" : "idle", 1, 0, 0)}</button>${_el_mark($scope1_id, "a")}`);
			_script($scope1_id, "a1");
			_patch_write($scope1_id, "wd", busy, 1);
			_scope($scope1_id, { d: busy });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
