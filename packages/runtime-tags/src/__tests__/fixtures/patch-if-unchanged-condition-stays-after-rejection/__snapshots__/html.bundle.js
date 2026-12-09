// template.marko
_shells({
	a: "a; ;<main></main>",
	a2: "a2;D ;<b> </b>",
	a3: "a3;D ;<i> </i>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0), $cg__input_title = _client_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<main>");
	_if(() => {
		if (globalThis.__PATCH_BRANCH_STAYS__) {
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "a", input.title, $wg__input_title, $scope0_reason, 0)}</b>`);
			$cg__input_title && _patch_render($scope1_id, "a0");
			_scope($scope1_id, { _: $wi__input_title && _scope_with_id($scope0_id) });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html(`<i>${_text_mark($scope2_id, "a", input.title, $wg__input_title, $scope0_reason, 0)}</i>`);
			$cg__input_title && _patch_render($scope2_id, "a1");
			_scope($scope2_id, { _: $wi__input_title && _scope_with_id($scope0_id) });
			return 1;
		}
	}, $scope0_id, "a", 1, 0, 1, 0, 0, ["a2", "a3"], 0, 0);
	_html("</main>");
}, 1);
