// tags/card.marko
const $template = "<section><button>clear</button><!></section>";
const $walks = "D b%l";
const $setup$1 = [[], ["b0"]];
_shells({ b: "b !b0;D b%;<section><button>clear</button><!></section>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<section><button>clear</button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 0) ? 0 : c, { n: 2 });
	_html("</section>");
	_script($scope0_id, "b0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "b1", c);
	_scope($scope0_id, {});
});

// template.marko
const $Row_content__walks = "D%c%l";
const $Row_content__template = "<em><!> <!></em>";
const $setup = [
	[],
	[],
	["a>", [[""]]],
	["b>", $setup$1]
];
_shells({
	a0: "a0",
	a: [$setup, `;${((_w0, _w1) => `/${_w0}&/${_w1}&`)($Row_content__walks, $walks)};${((_w0, _w1) => `${_w0}${_w1}`)($Row_content__template, $template)}`]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $mark__closures = /* @__PURE__ */ new Set();
	const mark = $global().label + "!";
	const Row = { content: _content_resume("a0", ({ n }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<em>${_text_mark($scope1_id, "a", mark, 1, 4, 0)} ${_text_mark($scope1_id, "b", n, _write_guard($scope1_reason, 0) * 2, $scope1_reason, 0)}</em>`);
		_unfilled_if() && _patch_subscribe($scope1_id, "a1");
		_subscribe(_unfilled_if() && $mark__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1");
	}, $scope0_id) };
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	Row.content({ n: 1 });
	_patch_child_end();
	_set_scope_reason(0);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	card_default({ content: Row });
	_patch_child_end();
	_fill_global_subscribe("a2", $scope0_id);
	_scope($scope0_id, {
		c: mark,
		e: $mark__closures,
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2)
	}) || _patch_write($scope0_id, "xc", mark) && _patch_subscribers($scope0_id, "a3", "c");
}, 1);
