// tags/card.marko
const $template = "<button>clear</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["b0"]];
_shells({ b: "b !b0; b%;<button>clear</button><!><!>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<button>clear</button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 0) ? 0 : c, { x: 1 });
	_script($scope0_id, "b0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "b1", c);
	_scope($scope0_id, {});
});

// template.marko
_shells({
	a0: "a0,<em>static</em>",
	a: "a;b%;<!><!><!>",
	a2: [[
		[],
		[],
		["a>", $setup],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&b`)($walks, $walks)};${/*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}<!>`)($template, $template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			card_default({ content: _content("a0", (x) => {
				_scope_reason();
				_scope_id();
				_html("<em>static</em>");
			}, $scope1_id, 1) });
			_patch_child_end();
			_set_scope_reason(0);
			const $childScope2 = _peek_scope_id($scope1_id, "b", 1);
			card_default({ content: _content_resume("a1", (x) => {
				_scope_reason();
				_scope_id();
				_html("<em>static</em>");
				return 1;
			}, $scope1_id) });
			_patch_child_end();
			_scope($scope1_id, {
				a: _existing_scope($childScope),
				b: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
