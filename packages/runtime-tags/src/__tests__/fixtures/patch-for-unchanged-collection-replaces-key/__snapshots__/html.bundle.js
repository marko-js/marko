// template.marko
_shells({
	a: "a; ;<main></main>",
	a1: "a1;D%b%;<b><!><!></b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main${_attr_class(input.title, $scope0_id, "a", $scope0_reason, 0)}>`);
	_for_of(globalThis.__PATCH_LOOP_KEYS__, (item) => {
		const $scope1_id = _scope_id();
		_html(`<b>${_text_mark($scope1_id, "a", item, 0, 0, 0)}${_text_mark($scope1_id, "b", input.title, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</b>`);
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a0");
		_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) });
	}, (item) => item, $scope0_id, "a", 1, 1, 1, 0, 0, "a1", 0, 0);
	_html(`</main>${_el_mark($scope0_id, "a")}`);
	_scope($scope0_id, {});
}, 1);
