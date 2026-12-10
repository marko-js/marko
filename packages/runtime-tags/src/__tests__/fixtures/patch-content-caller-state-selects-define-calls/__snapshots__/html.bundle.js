// tags/text-area.marko
const $Actions_content__walks = "b%c";
const $Actions_content__template = "<!><!><!>";
const $template = "<div><!><!></div>";
const $walks = "D%b%l";
const $setup$1 = [[]];
_shells({
	b: "b;D%b%;<div><!><!></div>",
	b1: "b1;b%;<!><!><!>",
	b2: `b2 >b>;${/*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($Actions_content__walks)};${/*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($Actions_content__template)}`,
	b3: `b3 >a>;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Actions_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Actions_content__template)}`
});
var text_area_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_actions = _client_guard($scope0_reason, 4), $wg__input_actions = _write_guard($scope0_reason, 4), $wi__input_show__OR__input_actions__OR__input_error__OR__input_open = _write_if($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 3), $wg__input_show = _write_guard($scope0_reason, 3), $wg__input_error = _write_guard($scope0_reason, 5), $ui__input_error__OR__input_open = _unfilled_if($scope0_reason, 0), $cg__input_error = _client_guard($scope0_reason, 5), $ui__input_show__OR__input_error__OR__input_open = _unfilled_if($scope0_reason, 1), $cg__input_open = _client_guard($scope0_reason, 6);
	const $scope0_id = _scope_id();
	const $input_actions__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	const Actions = { content: _content("b4", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "a", input.actions, {}, 2, 0, 0, $wg__input_actions, $scope0_reason, 4);
				$cg__input_actions && _patch_render($scope2_id, "b0");
				$wi__input_show__OR__input_actions__OR__input_error__OR__input_open && _subscribe(_unfilled_if($scope0_reason, 4) && $input_actions__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_actions && "b0", $wg__input_actions);
				$wg__input_actions || $wi__input_show__OR__input_actions__OR__input_error__OR__input_open && _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["b1"], $scope0_reason, 3);
		$cg__input_show && _patch_render($scope1_id, "b5");
		$wi__input_show__OR__input_actions__OR__input_error__OR__input_open && _subscribe(_unfilled_if($scope0_reason, 3) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_show && "b5", $wg__input_show);
		$wg__input_show || $wi__input_show__OR__input_actions__OR__input_error__OR__input_open && _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<div>");
	_if(() => {
		if (input.error) {
			const $scope3_id = _scope_id();
			_html(`<span>${_text_mark($scope3_id, "a", input.error, $wg__input_error, $scope0_reason, 5)}</span>`);
			const $childScope = _peek_scope_id($scope3_id, "b", 1, 0, $scope0_id);
			Actions.content({});
			_patch_child_end($childScope, $scope0_id);
			$cg__input_error && _patch_render($scope3_id, "b6");
			_scope($scope3_id, {
				_: _write_if($scope0_reason, 5) && _scope_with_id($scope0_id),
				b: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_error, 1, 0, 0, ["b2"], $scope0_reason, 5);
	_if(() => {
		if (input.open) {
			const $scope4_id = _scope_id();
			const $childScope2 = _peek_scope_id($scope4_id, "a", 2, 0, $scope0_id);
			Actions.content({});
			_patch_child_end($childScope2, $scope0_id);
			_scope($scope4_id, {
				_: _write_if($scope0_reason, 6) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 6), 1, 0, 0, ["b3"], $scope0_reason, 6);
	_html("</div>");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 0) && ($ui__input_error__OR__input_open || _unfilled_if($scope0_reason, 3)) && input.show,
		f: _write_if($scope0_reason, 1) && ($ui__input_show__OR__input_error__OR__input_open || _unfilled_if($scope0_reason, 4)) && input.actions,
		j: _write_if($scope0_reason, 4) && $input_actions__closures,
		i: _write_if($scope0_reason, 3) && $input_show__closures
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_error__OR__input_open && _patch_write($scope0_id, "xe", input.show, !_server_guard($scope0_reason, 3)) && ($cg__input_error || $cg__input_open) && _patch_subscribers($scope0_id, "b7", "e"), _filled_guard($scope0_reason, 4) && $ui__input_show__OR__input_error__OR__input_open && _patch_write($scope0_id, "xf", input.actions, !_server_guard($scope0_reason, 4)) && ($cg__input_error || $cg__input_open || $cg__input_show) && _patch_subscribers($scope0_id, "b8", "f"));
});

// template.marko
const $setup = [
	[],
	["a1"],
	["a>", $setup$1]
];
_shells({
	a0: "a0",
	a: [$setup, `;${((_w0) => `/${_w0}& b`)($walks)};${((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let error = void 0;
	_set_scope_reason(2174 | _updates_from($scope0_reason, 0) << 13);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	text_area_default({
		error,
		open: input.open,
		actions: attrTag({ content: _content_resume("a0", () => {
			_scope_reason();
			_scope_id();
			_html("<button>send</button>");
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", error);
	_scope($scope0_id, {
		f: error,
		a: _existing_scope($childScope)
	});
}, 1);
