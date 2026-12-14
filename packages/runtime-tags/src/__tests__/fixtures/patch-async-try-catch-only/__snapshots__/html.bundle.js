// template.marko
const $setup = [[[
	"Ta",
	"a2",
	"a1"
]]];
_shells({
	a1: "a1",
	a2: "a2;D ;<em> </em>",
	a: [$setup, ";D%;<main><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_message = _client_guard($scope0_reason, 0), $wg__input_message = _write_guard($scope0_reason, 0), $wi__input_message = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_message__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "a", input.message, $wg__input_message, $scope0_reason, 0)}</em>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", $cg__input_message);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_message__closures, _scope($scope1_id, { _: $wi__input_message && _scope_with_id($scope0_id) }), $cg__input_message && "a0", $wg__input_message);
		$wg__input_message || _resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("<em>bad</em>");
	}, 0, "a1", "a2");
	_html("</main>");
	_scope($scope0_id, { e: $wi__input_message && _unfilled_if($scope0_reason, 0) && $input_message__closures });
}, 1);
