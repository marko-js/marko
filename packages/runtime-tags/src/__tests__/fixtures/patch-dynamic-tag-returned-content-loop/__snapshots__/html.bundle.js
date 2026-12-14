// tags/a.marko
_shells({ b: "b," });
var a_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	return input.content;
});

// tags/b.marko
_shells({ c: "c,<i></i>" });
var b_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	_html("<i></i>");
	return input.content;
});

// tags/wrap.marko
const $template$1 = "<!><!><button>toggle</button><!><!><!>";
const $walks$1 = "b1b b%b%c";
const $setup$1 = [[], ["e4"]];
_shells({
	e: "e !e4;b1b b%b%;<!><!><button>toggle</button><!><!><!>",
	e3: "e3;b%;<!><!><!>",
	e2: "e2 e1;b%;<!><!><!>"
});
var wrap_default = _template("e", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_first__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_first = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $item__closures = /* @__PURE__ */ new Set();
	const $inputfirstAB_scope = _peek_scope_id();
	let item = _dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.first ? a_default : b_default, { content: input.content }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, "e0");
	_var($scope0_id, "b", $inputfirstAB_scope, "e0");
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "c")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_html("<header>");
			_dynamic_tag($scope1_id, "a", item, {}, 8);
			_html("</header>");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "d", 1, 1, 0, 0, 1);
	_if(() => {
		if (input.rows) {
			const $scope2_id = _scope_id();
			_for_to(2, 0, 1, (i) => {
				const $scope3_id = _scope_id();
				_dynamic_tag($scope3_id, "a", item, {}, 16);
				_subscribe($item__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), "e1");
			}, 0, $scope2_id, "a", 1, 1, 1, 0, 0, "e2", 0, 0);
			_scope($scope2_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "e", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["e3"], $scope0_reason, 3);
	_script($scope0_id, "e4");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "e5", (($fg__input_first ? " h" : "") + ($fg__input_content ? " i" : "")).slice(1), $scope0_reason, 0);
	_patch_let($scope0_id, "e6", open);
	_scope($scope0_id, {
		h: _write_if($scope0_reason, 2) && $ui__input_first__OR__input_content && input.first,
		i: _write_if($scope0_reason, 1) && $ui__input_first__OR__input_content && input.content,
		l: item,
		m: open,
		n: $item__closures
	}) || ($fg__input_first && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xh", input.first, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xi", input.content, !_server_guard($scope0_reason, 2)));
});

// tags/host.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1);
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	d0: "d0",
	d: [$setup, `;${((_w0) => `b/${_w0}&b`)($walks$1)};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var host_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const Item = { content: _content_resume("d0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<strong>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 0)}</strong>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "d1", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "d1", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 1) << 7);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({
		content: Item,
		rows: input.first
	});
	_patch_child_end();
	_scope($scope0_id, {
		d: input.label,
		g: _write_if($scope0_reason, 0) && $input_label__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "d2", "d");
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a2: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2), $fg__input_first = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 3) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			host_default({
				label: input.label,
				first: input.first
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a0");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a2"], $scope0_reason, 1);
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "a0", "e");
	$fg__input_first && $cg__input_show && _patch_render($scope0_id, "a1", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.label,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.first
	}) || ($fg__input_label && $ui__input_show && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)), $fg__input_first && $ui__input_show && _patch_write($scope0_id, "xf", input.first, !_server_guard($scope0_reason, 3)));
}, 1);
