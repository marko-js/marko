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
const $template$1 = "<!><!><!><!><!><!>";
const $walks$1 = "b1b%b%b%c";
const $setup$1 = [[]];
_shells({ e: "e;b1b%b%b%;<!><!><!><!><!><!>" });
var wrap_default = _template("e", (input) => {
	const $scope0_reason = _scope_reason(), $cr__input_tag = _client_renders($scope0_reason, 3), $ui__input_first__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_first = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2), $fg__input_tag = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $inputfirstAB_scope = _peek_scope_id();
	let item = _dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.first ? a_default : b_default, { content: input.content }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, "e0");
	_var($scope0_id, "b", $inputfirstAB_scope, "e0");
	_dynamic_tag($scope0_id, "c", item, {}, 8);
	_dynamic_tag($scope0_id, "d", $cr__input_tag ? 0 : input.tag || "p", { content: item }, 16);
	_dynamic_tag($scope0_id, "e", $cr__input_tag ? 0 : input.tag || "section", [{ content: item }], 24, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "e1", (($fg__input_first ? " h" : "") + ($fg__input_content ? " i" : "")).slice(1), $scope0_reason, 0);
	!_client_guard($scope0_reason, 3) && _patch_render($scope0_id, "e2", $fg__input_tag && "k");
	_scope($scope0_id, {
		h: _write_if($scope0_reason, 2) && $ui__input_first__OR__input_content && input.first,
		i: _write_if($scope0_reason, 1) && $ui__input_first__OR__input_content && input.content,
		k: input.tag,
		l: _write_if($scope0_reason, 3) && item
	}) || ($fg__input_first && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xh", input.first, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xi", input.content, !_server_guard($scope0_reason, 2)), $fg__input_tag && _patch_write($scope0_id, "xk", input.tag, !_server_guard($scope0_reason, 3)));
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
	d0: "d0 !d1; D ;<button> </button>",
	d: [$setup, `;${((_w0) => `b/${_w0}&b`)($walks$1)};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var host_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const Item = { content: _content("d0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<button>${_text_mark($scope1_id, "b", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "d1");
		$cg__input_label && _patch_render($scope1_id, "d2");
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "d2");
	}, $scope0_id, 0) };
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({ content: Item });
	_patch_child_end();
	_scope($scope0_id, {
		d: input.label,
		f: _write_if($scope0_reason, 0) && $input_label__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 0));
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
