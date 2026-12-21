// tags/inner.marko
const $template$2 = "<div><!></div>";
const $walks$2 = "D%l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/inner.marko": "__tests__/tags/inner.marko;D%;<div><!></div>" });
var inner_default = _template("__tests__/tags/inner.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/tags/inner.marko", 0);
});

// tags/outer.marko
const $template$1 = "<!><!><button class=toggle>toggle</button>";
const $walks$1 = "b%b b";
const $setup$1 = [[], ["__tests__/tags/outer.marko/effect#0"]];
_shells({ "__tests__/tags/outer.marko": "__tests__/tags/outer.marko !__tests__/tags/outer.marko/effect#0;b%b ;<!><!><button class=toggle>toggle</button>" });
var outer_default = _template("__tests__/tags/outer.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_actions = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			inner_default({ actions: input.actions });
			_patch_child_end();
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/outer.marko/setup/input_actions#2");
			_scope($scope1_id, { "#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope) }, "__tests__/tags/outer.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/tags/outer.marko/effect#0");
	$fg__input_actions && _patch_render($scope0_id, "__tests__/tags/outer.marko/setup/input_actions#2", "input_actions");
	_patch_let($scope0_id, "__tests__/tags/outer.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_actions: input.actions,
		open
	}, "__tests__/tags/outer.marko", 0, {
		input_actions: ["input.actions"],
		open: "1:6"
	}) || $fg__input_actions && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&`)($walks$1)};${((_w0) => `<!>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	outer_default({ actions: attrTag({ content: _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<button>send ${_text_mark($scope1_id, "#text/0", input.title, $wg__input_title * 2)}</button>`);
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/subscribe/input_title#1");
		_subscribe($wi__input_title && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4"), "__tests__/template.marko/subscribe/input_title#1", $wg__input_title);
	}, $scope0_id) }) });
	_patch_child_end();
	_scope($scope0_id, {
		input_title: input.title,
		"ClosureScopes:input_title/4": $wi__input_title && $input_title__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_title: ["input.title"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_title#2", "input_title");
}, 1);
