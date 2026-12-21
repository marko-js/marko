// tags/keep.marko
const $template$1 = "<button class=reset>reset</button><div><!></div>";
const $walks$1 = " bD%l";
const $setup$1 = [[], ["__tests__/tags/keep.marko/effect#0"]];
_shells({ "__tests__/tags/keep.marko": "__tests__/tags/keep.marko !__tests__/tags/keep.marko/effect#0; bD%;<button class=reset>reset</button><div><!></div>" });
var keep_default = _template("__tests__/tags/keep.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<button class=reset>reset</button>${_el_mark($scope0_id, "#button/0")}<div>`);
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 0) ? 0 : c, {}, 2, 0, 0, 1, _client_guard($scope0_reason, 0) << 1, 0, 1);
	_html("</div>");
	_script($scope0_id, "__tests__/tags/keep.marko/effect#0");
	_scope($scope0_id, { input_content: input.content }, "__tests__/tags/keep.marko", 0, { input_content: ["input.content"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#3": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_bs = _write_guard($scope0_reason, 0), $wg__input_note = _write_guard($scope0_reason, 1), $wi__input_bs = _write_if($scope0_reason, 0), $sg__input_note = _server_guard($scope0_reason, 1), $wi__input_note = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_note__closures;
	_for_of(input.bs, (b) => {
		const $scope1_id = _scope_id();
		$input_note__closures ||= new Set();
		const $for_content__b__closures = new Set();
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "PatchMarkedWrite:b", b, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope1_id, "__tests__/template.marko/subscribers/b#5", "b");
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		keep_default({ content: _content_resume("__tests__/template.marko/content#0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_html(`${_text_mark($scope2_id, "#text/0", b, $wg__input_bs)}:${_text_mark($scope2_id, "#text/1", input.note, $wg__input_note * 2)}`);
			_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_note#1");
			_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "__tests__/template.marko/subscribe/b#2");
			_subscribe($wi__input_bs && $for_content__b__closures, _subscribe($wi__input_note && $input_note__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "2:4"), "__tests__/template.marko/subscribe/input_note#1", $wg__input_bs || $wg__input_note), "__tests__/template.marko/subscribe/b#2", $wg__input_bs || $wg__input_note);
		}, $scope1_id) });
		_patch_child_end();
		_scope($scope1_id, {
			b,
			_: _scope_with_id($scope0_id),
			"ClosureScopes:b/6": $wi__input_bs && $for_content__b__closures,
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "1:2", { b: "1:6" });
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", $scope0_reason, 0);
	_scope($scope0_id, {
		input_note: (!$sg__input_note || _unfilled_if($scope0_reason, 0) || $input_note__closures) && input.note,
		"ClosureScopes:input_note/5": $wi__input_note && $input_note__closures
	}, "__tests__/template.marko", 0, { input_note: ["input.note"] }) || _filled_guard($scope0_reason, 1) && (!$sg__input_note || _unfilled_if($scope0_reason, 0) || $input_note__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !$sg__input_note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#4", "input_note");
}, 1);
