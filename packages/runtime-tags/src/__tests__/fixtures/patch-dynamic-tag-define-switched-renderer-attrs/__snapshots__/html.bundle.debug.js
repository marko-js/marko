// template.marko
const $Wrap_content__walks = "D l%c";
const $Wrap_content__template = "<span> </span><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($Wrap_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($Wrap_content__walks);
const $setup = [["#childScope/0>"]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content,b",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content,a",
	"__tests__/template.marko": `__tests__/template.marko #childScope/0>;${((_w0) => `/${_w0}&b`)($Wrap_content__walks)};${((_w0) => `${_w0}<!>`)($Wrap_content__template)}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_t = _updates_from($scope0_reason, 0), $wi__input_t = _write_if($scope0_reason, 0), $wg__input_t = _write_guard($scope0_reason, 0), $ui__input_x = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_t__closures = new Set();
	const A = { content: _content_resume("__tests__/template.marko_2*content", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html("a");
	}, $scope0_id) };
	const B = { content: _content_resume("__tests__/template.marko_3*content", () => {
		const $scope3_id = _scope_id();
		_scope_reason();
		_html("b");
	}, $scope0_id) };
	const Wrap = { content: _content("__tests__/template.marko_1*content", ({ n, content }) => {
		const $scope1_id = _scope_id(), $ui__input_t = _unfilled_if($scope0_reason, 0);
		const $scope1_reason = _scope_reason(), $uf__content = _updates_from($scope1_reason, 1), $fg__content = _filled_guard($scope1_reason, 1), $wg__content = _write_guard($scope1_reason, 1), $wg__n = _write_guard($scope1_reason, 0);
		_html(`<span>${_text_mark($scope1_id, "#text/0", n, $wg__n, $scope1_reason, 0)}</span>`);
		_dynamic_tag($scope1_id, "#text/1", _client_renders(($uf__input_t | $uf__content) << 1, 0) ? 0 : content, { title: input.t }, 1, 0, 0, $wg__input_t || $wg__content, ($uf__input_t | $uf__content) << 1, 0, 0, 1, $scope1_reason);
		_unfilled_if(($uf__input_t | $uf__content) << 1, 0) && _client_guard($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_t#0:3/subscribe");
		_patch_render($scope1_id, "__tests__/template.marko_1_input_t#0:3_content#5/setup", ((_filled_guard($scope0_reason, 0) ? " ^input_t" : "") + ($fg__content ? " content" : "")).slice(1), ($uf__input_t | $uf__content) << 1, 0);
		_subscribe(_unfilled_if(($uf__input_t | $uf__content) << 1, 0) && $wi__input_t && $input_t__closures, _scope($scope1_id, {
			content: $wi__input_t && ($ui__input_t || _unfilled_if($scope1_reason, 1)) && content,
			_: ($wi__input_t || _write_if($scope1_reason, 1)) && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "3:2", { content: "3:19" }), _client_guard(($uf__input_t | $uf__content) << 1, 0) && "__tests__/template.marko_1_input_t#0:3/subscribe", $wg__input_t || $wg__content || $wg__n) || $fg__content && $ui__input_t && _patch_write($scope1_id, "PatchMarkedWrite:content", content, !_server_guard($scope1_reason, 1));
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 2) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 1);
	Wrap.content({
		n: input.n,
		content: input.x === 1 ? A : B
	});
	_patch_child_end();
	$ui__input_x && _patch_write($scope0_id, "PatchWrite:A", A, 1);
	$ui__input_x && _patch_write($scope0_id, "PatchWrite:B", B, 1);
	_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/template.marko_0_input_x#5_A#6_B#7/setup");
	_scope($scope0_id, {
		input_t: _write_if($scope0_reason, 2) && ($ui__input_x || _unfilled_if($scope0_reason, 0)) && input.t,
		A: $ui__input_x && A,
		B: $ui__input_x && B,
		"ClosureScopes:input_t/9": $wi__input_t && $input_t__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_t: ["input.t"],
		A: "1:9",
		B: "2:9"
	}) || _filled_guard($scope0_reason, 0) && $ui__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_t", input.t, !_server_guard($scope0_reason, 0));
}, 1);
