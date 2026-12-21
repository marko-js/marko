// tags/card.marko
const $template$1 = "<section><button>clear</button><!></section>";
const $walks$1 = "D b%l";
const $setup$1 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0;D b%;<section><button>clear</button><!></section>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_n = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<section><button>clear</button>${_el_mark($scope0_id, "#button/0")}`);
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 0) ? 0 : c, { n: input.n });
	_html("</section>");
	_script($scope0_id, "__tests__/tags/card.marko/effect#0");
	!_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/tags/card.marko/setup/input_n+c#2", $fg__input_n && "input_n");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "__tests__/tags/card.marko/fill/c#1", c);
	_scope($scope0_id, {
		input_n: input.n,
		c: _write_if($scope0_reason, 2) && c
	}, "__tests__/tags/card.marko", 0, {
		input_n: ["input.n"],
		c: "1:6"
	}) || $fg__input_n && _patch_write($scope0_id, "PatchMarkedWrite:input_n", input.n, !_server_guard($scope0_reason, 2));
});

// template.marko
const $Row_content__walks = "D%c%l";
const $Row_content__template = "<em><!> <!></em>";
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!><!>`)($Row_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&%c`)($Row_content__walks);
const $setup = [["#childScope/0>"]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": `__tests__/template.marko #childScope/0>;${((_w0) => `/${_w0}&%c`)($Row_content__walks)};${((_w0) => `${_w0}<!><!>`)($Row_content__template)}`,
	"__tests__/template.marko/shell#3": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0), $uf__input_items = _updates_from($scope0_reason, 1), $ui__input_items = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const Row = { content: _content_resume("__tests__/template.marko/content#0", ({ n }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__n = _write_guard($scope1_reason, 0);
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 0)} ${_text_mark($scope1_id, "#text/1", n, $wg__n * 2, $scope1_reason, 0)}</em>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_label#1", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#1", $wg__input_label || $wg__n);
		$wg__input_label || $wg__n || _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	Row.content({ n: 0 });
	_patch_child_end();
	_for_of(input.items, (i) => {
		const $scope2_id = _scope_id();
		_set_scope_reason($uf__input_items << 1 | $uf__input_items << 5);
		const $childScope2 = _peek_scope_id($scope2_id, "#childScope/0", 1);
		card_default({
			content: Row,
			n: i
		});
		_patch_child_end();
		!_client_guard($scope0_reason, 1) && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:Row", Row);
		_scope($scope2_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/template.marko", "5:2");
	}, 0, $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", $scope0_reason, 1);
	$ui__input_items && _patch_write($scope0_id, "PatchWrite:Row", Row, 1);
	_scope($scope0_id, {
		input_label: input.label,
		Row: $ui__input_items && Row,
		"ClosureScopes:input_label/7": _write_if($scope0_reason, 0) && $input_label__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		Row: "1:9"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#2", "input_label");
}, 1);
