// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Ta",
	"a5",
	"a1"
]]];
_shells({
	a4: "a4",
	a2: "a2",
	a1: "a1",
	a5: "a5;D ;<p> </p>",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_early = _client_guard($scope0_reason, 0), $wg__input_early = _write_guard($scope0_reason, 0), $wi__input_early = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_early__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.early ? boom("early") : "ok", $wg__input_early, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", $cg__input_early);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_early__closures, _scope($scope1_id, { _: $wi__input_early && _scope_with_id($scope0_id) }), $cg__input_early && "a0", $wg__input_early);
		$wg__input_early || _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason(), $wi__err_message = _write_if($scope2_reason, 0);
		const $scope2_id = _scope_id(), $scope2_page = _page_render();
		const $catch_content__label__closures = /* @__PURE__ */ new Set();
		const label = err.message + "!";
		const Wrap = { content: _content_resume("a2", ({ content }) => {
			const $scope3_id = _scope_id();
			const $scope3_reason = _scope_reason();
			_html(`<div class=wrap${_attr("data-label", label, $scope3_id, "a")}>`);
			_dynamic_tag($scope3_id, "b", content, {}, 2, 0, 0, _write_guard($scope3_reason, 0));
			_html(`</div>${_el_mark($scope3_id, "a")}`);
			_subscribe(_unfilled_if() && $wi__err_message && $catch_content__label__closures, _scope($scope3_id, { _: $wi__err_message && _scope_with_id($scope2_id) }), "a3");
		}, $scope2_id) };
		_dynamic_tag($scope2_id, "a", $global$1.p ? "p" : Wrap, {}, 10, _content_resume("a4", () => {
			_scope_id();
			_scope_reason();
			_html("<em>x</em>");
		}, $scope2_id), 0, $scope2_page);
		_fill_global_subscribe("a6", $scope2_id);
		_unfilled_if() && _patch_write($scope2_id, "we", label, 1);
		_unfilled_if() && _patch_write($scope2_id, "wf", Wrap, 1);
		_scope($scope2_id, {
			e: _unfilled_if() && label,
			f: _unfilled_if() && Wrap,
			h: $wi__err_message && $catch_content__label__closures
		});
	}, 0, "a1", "a5");
	_scope($scope0_id, { e: $wi__input_early && _unfilled_if($scope0_reason, 0) && $input_early__closures });
}, 1);
