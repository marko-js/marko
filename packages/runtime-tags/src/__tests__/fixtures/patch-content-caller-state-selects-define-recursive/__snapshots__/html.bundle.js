// tags/text-area.marko
const $Tree_content__walks = "b%b%c";
const $Tree_content__template = "<!><!><!><!>";
const $template = "<div></div>";
const $setup$1 = [[]];
_shells({
	b: "b; ;<div></div>",
	b1: `b1 >b>;${/*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($Tree_content__walks)};${/*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($Tree_content__template)}`,
	b0: `b0 >>a>;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content__template)}`
});
var text_area_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_actions = _client_guard($scope0_reason, 1), $wg__input_actions = _write_guard($scope0_reason, 1), $wi__input_actions__OR__input_error = _write_if($scope0_reason, 0), $wi__input_error = _write_if($scope0_reason, 2), $wg__input_error = _write_guard($scope0_reason, 2), $ui__input_error = _unfilled_if($scope0_reason, 2), $cg__input_error = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_actions__closures = /* @__PURE__ */ new Set();
	const Tree = { content: _content("b2", ({ depth }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_dynamic_tag($scope1_id, "a", input.actions, {}, 2, 0, 0, $wg__input_actions, $scope0_reason, 1);
		_if(() => {
			if (depth) {
				const $scope3_id = _scope_id();
				_set_scope_reason(0);
				const $childScope = _peek_scope_id($scope3_id, "a", 1, 0, $scope0_id);
				Tree.content({ depth: depth - 1 });
				_patch_child_end($childScope, $scope0_id);
				_scope($scope3_id, {
					_: $wi__input_error && _scope_with_id($scope1_id),
					a: _existing_scope($childScope)
				});
				return 0;
			}
		}, $scope1_id, "b", 1, 0, 1, 0, 0, ["b0"], $scope1_reason, 0);
		$cg__input_actions && _patch_render($scope1_id, "b3");
		$wi__input_actions__OR__input_error && _subscribe(_unfilled_if($scope0_reason, 1) && $input_actions__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_actions && "b3", $wg__input_actions);
		$wg__input_actions || $wi__input_actions__OR__input_error && _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<div>");
	_if(() => {
		if (input.error) {
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "a", input.error, $wg__input_error, $scope0_reason, 2)}</span>`);
			_set_scope_reason(0);
			const $childScope2 = _peek_scope_id($scope2_id, "b", 2, 0, $scope0_id);
			Tree.content({ depth: 1 });
			_patch_child_end($childScope2, $scope0_id);
			$cg__input_error && _patch_render($scope2_id, "b4");
			_scope($scope2_id, {
				_: $wi__input_error && _scope_with_id($scope0_id),
				b: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_error, 1, 0, 0, ["b1"], $scope0_reason, 2);
	_html(`</div>${_el_mark($scope0_id, "a", $wg__input_error)}`);
	_scope($scope0_id, {
		d: $wi__input_error && ($ui__input_error || _unfilled_if($scope0_reason, 1)) && input.actions,
		f: _write_if($scope0_reason, 1) && $input_actions__closures
	}) || _filled_guard($scope0_reason, 1) && $ui__input_error && _patch_write($scope0_id, "xd", input.actions, !_server_guard($scope0_reason, 1)) && $cg__input_error && _patch_subscribers($scope0_id, "b5", "d");
});

// template.marko
const $setup = [
	[],
	["a2"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}& b`)(" b")};${((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	let error = void 0;
	_set_scope_reason(34);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	text_area_default({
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
