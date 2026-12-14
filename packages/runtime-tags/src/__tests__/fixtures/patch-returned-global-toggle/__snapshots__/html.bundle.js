// tags/one.marko
_shells({ b: "b," });
var one_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	return input.content;
});

// tags/two.marko
_shells({ c: "c,<i></i>" });
var two_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	_html("<i></i>");
	return input.content;
});

// tags/wrap.marko
const $template = "<!><!><button>toggle</button><!><!>";
const $walks = "b1b b%c";
const $setup$1 = [[], ["d1"]];
_shells({ d: "d !d1;b1b b%;<!><!><button>toggle</button><!><!>" });
var wrap_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_first__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_first = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $inputfirstAB_scope = _peek_scope_id();
	let item = _dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.first ? one_default : two_default, { content: input.content }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, "d0");
	_var($scope0_id, "b", $inputfirstAB_scope, "d0");
	let on = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "c")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", item, {}, 8);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "d");
	_script($scope0_id, "d1");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "d2", (($fg__input_first ? " g" : "") + ($fg__input_content ? " h" : "")).slice(1), $scope0_reason, 0);
	_patch_let($scope0_id, "d3", on);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 2) && $ui__input_first__OR__input_content && input.first,
		h: _write_if($scope0_reason, 1) && $ui__input_first__OR__input_content && input.content,
		j: item,
		k: on
	}) || ($fg__input_first && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xg", input.first, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xh", input.content, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a0: "a0",
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)($walks)};${((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const Item = { content: _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<em>${_text_mark($scope1_id, "a", $global$1.x, 1, 4, 0)}</em>`);
		_fill_global_subscribe("a1", $scope1_id);
		_scope($scope1_id, {});
	}, $scope0_id) };
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({ content: Item });
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
