// tags/text-area.marko
const $Actions_content__walks = "b%c";
const $Actions_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<div><span> </span>${_w0}</div>`)($Actions_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `E l/${_w0}&l`)($Actions_content__walks);
const $setup$1 = [["b>"]];
_shells({
	b: `b b>;${((_w0) => `E l/${_w0}&l`)($Actions_content__walks)};${((_w0) => `<div><span> </span>${_w0}</div>`)($Actions_content__template)}`,
	b2: "b2;b%;<!><!><!>"
});
var text_area_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_actions = _client_guard($scope0_reason, 0), $wg__input_actions = _write_guard($scope0_reason, 0), $wi__input_actions = _write_if($scope0_reason, 0), $ui__input_open = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_actions__closures = /* @__PURE__ */ new Set();
	const Actions = { content: _content("b0", ({ error }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wi__error = _write_if($scope1_reason, 0);
		_if(() => {
			if (error) {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "a", input.actions, {}, 2, 0, 0, $wg__input_actions, $scope0_reason, 0);
				$cg__input_actions && _patch_render($scope2_id, "b1");
				($wi__input_actions || $wi__error) && _subscribe(_unfilled_if($scope0_reason, 0) && $input_actions__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_actions && "b1", $wg__input_actions);
				$wg__input_actions || ($wi__input_actions || $wi__error) && _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, _write_guard($scope1_reason, 0), 1, 0, 0, ["b2"], $scope1_reason, 0);
		($wi__input_actions || $wi__error) && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, $scope0_id) };
	_html(`<div><span>${_text_mark($scope0_id, "a", input.error, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</span>`);
	_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
	const $childScope = _peek_scope_id($scope0_id, "b", 1);
	Actions.content({ error: input.open });
	_patch_child_end();
	_html("</div>");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && ($ui__input_open || _unfilled_if($scope0_reason, 0)) && input.actions,
		h: $wi__input_actions && $input_actions__closures,
		b: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 0) && $ui__input_open && _patch_write($scope0_id, "xe", input.actions, !_server_guard($scope0_reason, 0)) && _client_guard($scope0_reason, 2) && _patch_subscribers($scope0_id, "b3", "e");
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1]
];
_shells({
	a1: "a1",
	a: [$setup, `;${((_w0) => `/${_w0}& b`)($walks)};${((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 2), $wg__input_title = _write_guard($scope0_reason, 2), $ui__input_open = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	let error = void 0;
	_set_scope_reason(8 | _updates_from($scope0_reason, 1) << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	text_area_default({
		error,
		open: input.open,
		actions: attrTag({ content: _content_resume("a1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<button>send ${_text_mark($scope1_id, "a", input.title, $wg__input_title * 2, $scope0_reason, 2)}</button>`);
			$cg__input_title && _patch_render($scope1_id, "a2");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_title__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_title && "a2", $wg__input_title);
			$wg__input_title || _resume_branch($scope1_id);
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a3", error);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 1) && ($ui__input_open || _unfilled_if($scope0_reason, 2)) && input.title,
		g: error,
		h: _write_if($scope0_reason, 2) && $input_title__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 2) && $ui__input_open && _patch_write($scope0_id, "xf", input.title, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "a4", "f");
}, 1);
