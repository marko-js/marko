// tags/one.marko
_shells({ c: "c," });
var one_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	return input.content;
});

// tags/two.marko
_shells({ d: "d,<i></i>" });
var two_default = _template("d", (input) => {
	_scope_reason();
	_scope_id();
	_html("<i></i>");
	return input.content;
});

// tags/wrap.marko
const $template$1 = "<!><!><!><s> </s><div></div><!><!>";
const $walks$1 = "b1b1bD l b%c";
const $setup$1 = [[]];
_shells({
	e: "e;b1b1bD l b%;<!><!><!><s> </s><div></div><!><!>",
	e2: "e2;D%;<header><!></header>"
});
var wrap_default = _template("e", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_first__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_first = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $inputfirstAB_scope = _peek_scope_id();
	let item = _dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.first ? one_default : two_default, { content: input.content }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, "e0");
	_var($scope0_id, "b", $inputfirstAB_scope, "e0");
	const $item_scope = _peek_scope_id();
	let value = _dynamic_tag($scope0_id, "c", item, {}, 8, 0, 0, 1, void 0, void 0, void 0, void 0, 0, "e1");
	_var($scope0_id, "d", $item_scope, "e1");
	_html(`<s>${_text_mark($scope0_id, "e", value)}</s><div>`);
	_attr_content("f", $scope0_id, item, 2, 1, _return_source(item) << 1, 0);
	_html(`</div>${_el_mark($scope0_id, "f")}`);
	_if(() => {
		if (item) {
			const $scope1_id = _scope_id();
			_html("<header>");
			_dynamic_tag($scope1_id, "a", item, {}, 24);
			_html("</header>");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "g", 1, 1, 1, 0, 0, ["e2"], _return_source(item) << 1, 0);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "e3", (($fg__input_first ? " j" : "") + ($fg__input_content ? " k" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		j: _write_if($scope0_reason, 2) && $ui__input_first__OR__input_content && input.first,
		k: _write_if($scope0_reason, 1) && $ui__input_first__OR__input_content && input.content
	}) || ($fg__input_first && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xj", input.first, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xk", input.content, !_server_guard($scope0_reason, 2)));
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
	b0: "b0;D ;<em> </em>",
	b: [$setup, `;${((_w0) => `b/${_w0}&b`)($walks$1)};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var host_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	const Item = { content: _content("b0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<em>${_text_mark($scope1_id, "a", $global$1.x, 1, 4, 0)}</em>`);
		const $return = input.label;
		_fill_global_subscribe("b1", $scope1_id);
		$cg__input_label && _patch_render($scope1_id, "b2");
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: $wi__input_label && _scope_with_id($scope0_id) }), $cg__input_label && "b2");
		return $return;
	}, $scope0_id, 0) };
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({ content: Item });
	_patch_child_end();
	_scope($scope0_id, {
		f: $wi__input_label && $input_label__closures,
		a: _existing_scope($childScope)
	});
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			host_default({ label: input.label });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label }) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1));
}, 1);
