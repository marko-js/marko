// tags/inner.marko
const $template$1 = "<div><!></div>";
const $setup$2 = [[]];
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
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	c: "c;b%;<!><!><!>",
	c1: [[
		[],
		[],
		["a>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l")};${$template$1}`]
});
var outer_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_error = _unfilled_if($scope0_reason, 0), $fg__input_actions = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			inner_default({ actions: input.actions });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "c0");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["c1"], $scope0_reason, 0);
	$fg__input_actions && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "c0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_error || _unfilled_if($scope0_reason, 1)) && input.actions }) || $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "xe", input.actions, !_server_guard($scope0_reason, 1));
});

// template.marko
const $setup = [
	[],
	["a2"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}& b`)("b%c")};${((_w0) => `<!>${_w0}<button class=toggle>toggle</button>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	let error = void 0;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	outer_default({
		error,
		actions: attrTag({ content: _content_resume("a1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<button>send ${_text_mark($scope1_id, "a", input.title, $wg__input_title * 2)}</button>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a0");
			_subscribe($wi__input_title && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a0", $wg__input_title);
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a4", error);
	_scope($scope0_id, {
		e: input.title,
		f: error,
		g: $wi__input_title && $input_title__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a3", "e");
}, 1);
