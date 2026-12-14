// tags/card.marko
const $template$1 = "<section><button>clear</button><!></section>";
const $walks = "D b%l";
const $setup$1 = [[], ["b0"]];
_shells({ b: "b !b0;D b%;<section><button>clear</button><!></section>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<section><button>clear</button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 0) ? 0 : c, {}, 2, 0, 0, 1, _client_guard($scope0_reason, 0) << 1, 0, 1);
	_html("</section>");
	_script($scope0_id, "b0");
	_scope($scope0_id, {});
});

// tags/wrap.marko
const $template = "<!><!><!>";
const $setup = [[]];
_shells({ c: "c;b%;<!><!><!>" });
var wrap_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_scope($scope0_id, {});
});

// template.marko
const $Box_content__walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $Box_content__template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template);
_shells({
	a0: "a0,<em>static</em>",
	a1: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template$1}`],
	a: "a;b%;<!><!><!>",
	a3: [[
		[],
		[],
		["a>a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Box_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Box_content__template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const Box = { content: _content("a2", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_set_scope_reason(0);
		const $childScope2 = _peek_scope_id($scope1_id, "a", 1);
		wrap_default({ content: _content("a1", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope3_id, "a", 0);
			card_default({ content: _content("a0", () => {
				_scope_reason();
				_scope_id();
				_html("<em>static</em>");
			}, $scope3_id, 1) });
			_patch_child_end();
			_scope($scope3_id, { a: _existing_scope($childScope) });
		}, $scope1_id, 0) });
		_patch_child_end();
		_scope($scope1_id, { a: _existing_scope($childScope2) });
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			const $childScope3 = _peek_scope_id($scope2_id, "a", 2);
			Box.content({});
			_patch_child_end();
			_scope($scope2_id, { a: _existing_scope($childScope3) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a3"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
