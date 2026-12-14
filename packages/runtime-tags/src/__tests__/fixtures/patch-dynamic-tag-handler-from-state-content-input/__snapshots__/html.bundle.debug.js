// template.marko
const $Wrap_content2__walks = "b%c";
const $Wrap_content2__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Wrap_content2__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Wrap_content2__walks);
const $setup = [[]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": `__tests__/template.marko !;${((_w0) => `b/${_w0}&b`)($Wrap_content2__walks)};${((_w0) => `<!>${_w0}<!>`)($Wrap_content2__template)}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_after = _updates_from($scope0_reason, 0), $cg__input_after = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_after__closures = new Set();
	const Wrap = { content: _content("__tests__/template.marko_2*content", ({ as, onClick, content }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $fg__as = _filled_guard($scope2_reason, 4), $fg__content = _filled_guard($scope2_reason, 6);
		_dynamic_tag($scope2_id, "#text/0", _client_renders($scope2_reason, 3) ? 0 : as, {
			onClick,
			content
		}, 1, 0, 0, _write_guard($scope2_reason, 3), $scope2_reason, 3, 0, 4);
		_patch_render($scope2_id, "__tests__/template.marko_2_as#3_onClick#4_content#5/setup", (($fg__as ? " as" : "") + ($fg__content ? " content" : "")).slice(1), $scope2_reason, 3);
		_write_if($scope2_reason, 3) && _scope($scope2_id, {
			as: _write_if($scope2_reason, 2) && as,
			content: _write_if($scope2_reason, 0) && content
		}, "__tests__/template.marko", "1:1", {
			as: "1:15",
			onClick: "1:19",
			content: "1:28"
		}) || ($fg__as && _patch_write($scope2_id, "PatchMarkedWrite:as", as, 1), $fg__content && _patch_write($scope2_id, "PatchMarkedWrite:content", content, 1));
	}, $scope0_id) };
	const Message = { content: _content("__tests__/template.marko_3*content", (input) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason(), $ui__input_before__OR__input_after = _unfilled_if($scope3_reason, 0), $fg__input_before = _filled_guard($scope3_reason, 1);
		_html(_text_mark($scope3_id, "#text/0", input.before + input.after, _write_guard($scope3_reason, 0) * 2, $scope3_reason, 0));
		_patch_render($scope3_id, "__tests__/template.marko_3_input_before#3_input_after#4/setup", (($fg__input_before ? " input_before" : "") + (_filled_guard($scope3_reason, 2) ? " input_after" : "")).slice(1), $scope3_reason, 0);
		_scope($scope3_id, { input_before: _write_if($scope3_reason, 2) && $ui__input_before__OR__input_after && input.before }, "__tests__/template.marko", "4:1", {
			input_before: ["input.before", "4:16"],
			input_after: ["input.after", "4:16"]
		}) || $fg__input_before && _unfilled_if($scope3_reason, 2) && _patch_write($scope3_id, "PatchMarkedWrite:input_before", input.before, 1);
	}, $scope0_id) };
	let x = 1;
	_set_scope_reason(2210);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/0", 2);
	Wrap.content({
		as: "div",
		onClick: _resume_scoped(function() {
			console.log(x++);
		}, "__tests__/template.marko_0/onClick", $scope0_id),
		content: _content_resume("__tests__/template.marko_1*content", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_after << 1 | $uf__input_after << 5);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 1);
			Message.content({
				before: "hello",
				after: input.after
			});
			_patch_child_end();
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_after#0:3/subscribe", $cg__input_after);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_after__closures, _scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "8:1"), $cg__input_after && "__tests__/template.marko_1_input_after#0:3/subscribe", 0);
			_resume_branch($scope1_id);
		}, $scope0_id)
	});
	_patch_child_end();
	_patch_let($scope0_id, "__tests__/template.marko_0_x#4/fill", x);
	_scope($scope0_id, {
		input_after: input.after,
		x,
		"ClosureScopes:input_after/5": _write_if($scope0_reason, 0) && $input_after__closures,
		"#childScope/0": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		input_after: ["input.after"],
		x: "7:5"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_after", input.after, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_after#3/subscribers", "input_after");
	_resume_branch($scope0_id);
}, 1);
