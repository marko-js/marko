// tags/my-tag.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({ "__tests__/tags/my-tag.marko": "__tests__/tags/my-tag.marko !;b%;<!><!><!>" });
var my_tag_default = _template("__tests__/tags/my-tag.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 3), $fg__input_as = _filled_guard($scope0_reason, 1), $fg__input_class = _filled_guard($scope0_reason, 2), $fg__htmlInput = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const { as: inputAs, class: inputClass, content: inputContent, ...htmlInput } = input;
	const startContent = { content: _content_resume("__tests__/tags/my-tag.marko_1*content", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html("default");
	}, $scope0_id) };
	let content = startContent;
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : inputAs || "div", {
		...htmlInput,
		class: ["foo", inputClass],
		content
	});
	_script($scope0_id, "__tests__/tags/my-tag.marko_0_inputContent#5", 1, $fg__input_content);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2) || !_client_guard($scope0_reason, 4)) && _patch_render($scope0_id, "__tests__/tags/my-tag.marko_0_inputAs#3_inputClass#4_htmlInput#6_content#8/setup", (($fg__input_as ? " inputAs" : "") + ($fg__input_class ? " inputClass" : "") + ($fg__htmlInput ? " htmlInput" : "")).slice(1));
	_patch_let($scope0_id, "__tests__/tags/my-tag.marko_0_content#8/fill", content);
	_scope($scope0_id, {
		inputAs,
		inputClass,
		inputContent,
		htmlInput,
		content: _write_if($scope0_reason, 0) && content
	}, "__tests__/tags/my-tag.marko", 0, {
		inputAs: "1:13",
		inputClass: "1:29",
		inputContent: "1:50",
		htmlInput: "1:67",
		content: "6:5"
	}) || ($fg__input_as && _patch_write($scope0_id, "PatchMarkedWrite:inputAs", inputAs, !_server_guard($scope0_reason, 1)), $fg__input_class && _patch_write($scope0_id, "PatchMarkedWrite:inputClass", inputClass, !_server_guard($scope0_reason, 2)), $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:inputContent", inputContent, !_server_guard($scope0_reason, 3)), $fg__htmlInput && _patch_write($scope0_id, "PatchMarkedWrite:htmlInput", htmlInput, !_server_guard($scope0_reason, 4)));
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_id__OR__input_title = _updates_from($scope0_reason, 2), $ui__input_id__OR__input_title = _unfilled_if($scope0_reason, 2), $ui__input_on = _unfilled_if($scope0_reason, 5), $ui__input_on__OR__input_title = _unfilled_if($scope0_reason, 1), $ui__input_on__OR__input_id = _unfilled_if($scope0_reason, 0), $fg__input_as = _filled_guard($scope0_reason, 6), $fg__input_id = _filled_guard($scope0_reason, 7), $cg__input_on = _client_guard($scope0_reason, 5), $fg__input_title = _filled_guard($scope0_reason, 8);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.on) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 4) << 1 | _updates_from($scope0_reason, 6) << 3 | $uf__input_id__OR__input_title << 5 | $uf__input_id__OR__input_title << 9);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			my_tag_default({
				as: input.as,
				id: input.id,
				title: input.title,
				content: _content_resume("__tests__/template.marko_2*content", () => {
					_scope_reason();
					const $scope2_id = _scope_id();
					_html("Div");
				}, $scope1_id)
			});
			_patch_child_end();
			_client_guard($scope0_reason, 6) && _patch_render($scope1_id, "__tests__/template.marko_1_input_as#0:4/setup");
			_patch_render($scope1_id, "__tests__/template.marko_1_input_id#0:5_input_title#0:6/setup", ((_filled_guard($scope0_reason, 7) ? " ^input_id" : "") + (_filled_guard($scope0_reason, 8) ? " ^input_title" : "")).slice(1), $scope0_reason, 2);
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 4) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 5), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 5);
	$fg__input_as && $cg__input_on && _patch_render($scope0_id, "__tests__/template.marko_1_input_as#0:4/setup", "input_as");
	$fg__input_id && $cg__input_on && _patch_render($scope0_id, "__tests__/template.marko_1_input_id#0:5/setup", "input_id");
	$fg__input_title && $cg__input_on && _patch_render($scope0_id, "__tests__/template.marko_1_input_title#0:6/setup", "input_title");
	_scope($scope0_id, {
		input_as: _write_if($scope0_reason, 5) && ($ui__input_on || _unfilled_if($scope0_reason, 6)) && input.as,
		input_id: _write_if($scope0_reason, 1) && ($ui__input_on__OR__input_title || $ui__input_id__OR__input_title) && input.id,
		input_title: _write_if($scope0_reason, 0) && ($ui__input_on__OR__input_id || $ui__input_id__OR__input_title) && input.title
	}, "__tests__/template.marko", 0, {
		input_as: ["input.as"],
		input_id: ["input.id"],
		input_title: ["input.title"]
	}) || ($fg__input_as && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_as", input.as, !_server_guard($scope0_reason, 6)), $fg__input_id && $ui__input_on__OR__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_id", input.id, !_server_guard($scope0_reason, 7)), $fg__input_title && $ui__input_on__OR__input_id && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 8)));
}, 1);
