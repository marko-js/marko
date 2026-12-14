// template.marko
_shells({
	a: "a; ;<main></main>",
	a1: "a1;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<main${_attr_class(input.title, $scope0_id, "a", $scope0_reason, 0)}>`);
	_if(() => {
		if (globalThis.__PATCH_BRANCH_SHOWN__) {
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "a", input.title, $wg__input_title, $scope0_reason, 0)}</b>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_title, 1, 0, 0, ["a1"], 0, 0);
	_html(`</main>${_el_mark($scope0_id, "a", $wg__input_title)}`);
	_scope($scope0_id, {});
}, 1);
