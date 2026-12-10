// tags/a.marko
_shells({ b: "b;D%;<section><!></section>" });
var a_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_tag__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_tag = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.tag || "p", { content: input.content }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b0", (($fg__input_tag ? " d" : "") + ($fg__input_content ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_tag__OR__input_content && input.tag,
		e: _write_if($scope0_reason, 1) && $ui__input_tag__OR__input_content && input.content
	}) || ($fg__input_tag && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.tag, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2)));
});

// tags/b.marko
_shells({ c: "c;D%;<div><!></div>" });
var b_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_tag__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_tag = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.tag || "p", { content: input.content }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "c0", (($fg__input_tag ? " d" : "") + ($fg__input_content ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_tag__OR__input_content && input.tag,
		e: _write_if($scope0_reason, 1) && $ui__input_tag__OR__input_content && input.content
	}) || ($fg__input_tag && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.tag, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2)));
});

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $setup$1 = [[]];
_shells({ e: "e;b%;<!><!><!>" });
var wrap_default = _template("e", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_as__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_as = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.as ? a_default : b_default, { content: input.content }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "e0", (($fg__input_as ? " d" : "") + ($fg__input_content ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_as__OR__input_content && input.as,
		e: _write_if($scope0_reason, 1) && $ui__input_as__OR__input_content && input.content
	}) || ($fg__input_as && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.as, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2)));
});

// tags/host.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	d0: "d0 !d1; D ;<button> </button>",
	d: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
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
	a0: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const data = $global().data;
	_if(() => {
		if (data.on) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			host_default({ label: data.label });
			_patch_child_end();
			_scope($scope1_id, {
				_: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, $scope0_page, 1, 0, 0, ["a0"]);
	_fill_global_subscribe("a1", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "wd", data?.label, 1);
	_scope($scope0_id, { d: _unfilled_if() && data?.label });
}, 1);
