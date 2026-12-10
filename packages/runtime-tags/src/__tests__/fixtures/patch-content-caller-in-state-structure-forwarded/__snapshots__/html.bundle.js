// tags/inner.marko
_shells({ b: "b;D%;<div><!></div>" });
var inner_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// tags/outer.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $setup$1 = [[], ["c1"]];
_shells({ c: "c !c1;b%b ;<!><!><button class=toggle>toggle</button>" });
var outer_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_actions = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			inner_default({ actions: input.actions });
			_patch_child_end();
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "c0");
			_scope($scope1_id, { a: _write_if($scope0_reason, 0) && _existing_scope($childScope) });
			return 0;
		}
	}, $scope0_id, "a", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "c1");
	$fg__input_actions && _patch_render($scope0_id, "c0", "e");
	_patch_let($scope0_id, "c2", open);
	_scope($scope0_id, {
		e: input.actions,
		f: open
	}) || $fg__input_actions && _patch_write($scope0_id, "xe", input.actions, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&`)($walks)};${((_w0) => `<!>${_w0}`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	outer_default({ actions: attrTag({ content: _content_resume("a1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<button>send ${_text_mark($scope1_id, "a", input.title, $wg__input_title * 2)}</button>`);
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a0");
		_subscribe($wi__input_title && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a0", $wg__input_title);
	}, $scope0_id) }) });
	_patch_child_end();
	_scope($scope0_id, {
		d: input.title,
		e: $wi__input_title && $input_title__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.title, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a2", "d");
}, 1);
