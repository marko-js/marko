// template.marko
function boom(error) {
	throw error;
}
const $setup = [[[
	"Ta",
	"a4",
	"a3"
]]];
_shells({
	a3: "a3 !a0",
	a4: "a4;D ;<p> </p>",
	a: [$setup, ";D%;<main><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_error = _client_guard($scope0_reason, 0), $wg__input_error = _write_guard($scope0_reason, 0), $wi__input_error = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_error__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a2", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_error__closures, _scope($scope1_id, { _: $wi__input_error && _scope_with_id($scope0_id) }), $cg__input_error && "a2", $wg__input_error);
		$wg__input_error || _resume_branch($scope1_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		let shown = err.message;
		_html(`<button>${_text_mark($scope2_id, "b", shown)}</button>${_el_mark($scope2_id, "a")}`);
		_script($scope2_id, "a0");
		_patch_let($scope2_id, "a1", shown);
		_scope($scope2_id, { f: shown });
	}, 0, "a3", "a4");
	_html("</main>");
	_scope($scope0_id, { e: $wi__input_error && _unfilled_if($scope0_reason, 0) && $input_error__closures });
}, 1);
