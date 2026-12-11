// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b4"]]];
_shells({
	b4: "b4 !b1; b%bD ;<button class=em>em</button><!><p> </p>",
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_tag = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_tag__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		let tag = input.tag;
		_html(`<button class=em>em</button>${_el_mark($scope1_id, "a")}`);
		_dynamic_tag($scope1_id, "b", _client_renders($scope0_reason, 1) ? 0 : tag, { class: "named" }, 0, _content_resume("b0", () => {
			_scope_id();
			_scope_reason();
			_html("named");
		}, $scope1_id));
		_html(`<p>${_text_mark($scope1_id, "c", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_script($scope1_id, "b1");
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b2", $cg__input_tag);
		_filled_guard($scope0_reason, 1) && _patch_let($scope1_id, "b3", tag);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_tag__closures, _scope($scope1_id, {}), $cg__input_tag && "b2");
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { f: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_tag__closures });
});

// template.marko
_shells({
	a: "a !a2; b%;<button class=swap>swap</button><!><!>",
	a1: [[
		["a4"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_tag = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2 | _updates_from($scope0_reason, 2) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({
				promise: p,
				tag: input.tag
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	_script($scope0_id, "a2");
	$fg__input_tag && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a0", "g");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a3", p);
	_scope($scope0_id, {
		g: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.tag,
		h: $wi__input_show && p
	}) || $fg__input_tag && $ui__input_show && _patch_write($scope0_id, "xg", input.tag, !_server_guard($scope0_reason, 2));
}, 1);
