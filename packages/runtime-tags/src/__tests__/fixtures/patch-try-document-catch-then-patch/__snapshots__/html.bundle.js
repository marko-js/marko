// template.marko
function boom() {
	throw new Error("boom");
}
const $setup = [[[
	"Ta",
	"a3",
	"a2"
], [
	"Tb",
	"a5",
	"a4"
]]];
_shells({
	a4: "a4",
	a5: "a5,<aside>unchanged</aside>",
	a2: "a2",
	a3: "a3;D%b%;<em><!><!></em>",
	a: [$setup, ";D%b%;<main><!><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_message = _client_guard($scope0_reason, 1), $wg__input_message = _write_guard($scope0_reason, 1), $wg__input_boom = _write_guard($scope0_reason, 2), $cg__input_boom = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_message__closures = /* @__PURE__ */ new Set();
	const $input_boom__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "a", input.message, $wg__input_message, $scope0_reason, 1)}${_text_mark($scope1_id, "b", input.boom ? boom() : "", $wg__input_boom * 2, $scope0_reason, 2)}</em>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a0", $cg__input_message);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a1", $cg__input_boom);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_boom__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_message__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_message && "a0", $wg__input_message || $wg__input_boom), $cg__input_boom && "a1", $wg__input_message || $wg__input_boom);
		$wg__input_message || $wg__input_boom || _resume_branch($scope1_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<b>${_text_mark($scope2_id, "a", err.message, 1, 4, 0)}</b>`);
		_scope($scope2_id, {});
	}, 0, "a2", "a3");
	_try($scope0_id, "b", () => {
		_scope_reason();
		_scope_id();
		_html("<aside>unchanged</aside>");
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("unavailable");
	}, 0, "a4", "a5");
	_html("</main>");
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_message__closures,
		h: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_boom__closures
	});
}, 1);
