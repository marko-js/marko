// template.marko
const $setup = [[[
	"Tb",
	"a3",
	"a2"
]]];
_shells({
	a2: "a2",
	a3: "a3;b%;<!><!><!>",
	a: [$setup, "; D%;<main><!></main>"],
	a1: "a1;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 0), $wg__input_title = _write_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	_html(`<main${_attr_class(input.title, $scope0_id, "a", $scope0_reason, 0)}>`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (globalThis.__PATCH_TRY_BRANCH_SHOWN__) {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "a", input.title, $wg__input_title, $scope0_reason, 0)}</b>`);
				_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a0", $cg__input_title);
				_subscribe(_unfilled_if($scope0_reason, 0) && $input_title__closures, _scope($scope2_id, { _: $wi__input_title && _scope_with_id($scope1_id) }), $cg__input_title && "a0", $wg__input_title);
				$wg__input_title || _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, 0, 1, 0, 0, ["a1"], 0, 0);
		$wi__input_title && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("caught");
	}, 0, "a2", "a3");
	_html(`</main>${_el_mark($scope0_id, "a", $wg__input_title)}`);
	_scope($scope0_id, { f: $wi__input_title && _unfilled_if($scope0_reason, 0) && $input_title__closures });
}, 1);
