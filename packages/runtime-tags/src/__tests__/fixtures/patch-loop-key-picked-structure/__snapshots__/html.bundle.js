// tags/pick.marko
const $template$1 = "<!><!><!>";
const $setup$2 = [[]];
_shells({ b: "b;b%;<!><!><!>" });
var pick_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_scope($scope0_id, {});
});

// tags/rows.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	c2: "c2",
	c1: "c1",
	c: "c;b%;<!><!><!>",
	c4: [[
		[],
		["c9"],
		["c>", $setup$2],
		["e>", [[""]]]
	], `;${/*@__PURE__*/ ((_w0) => `b%b%b/${_w0}&%0&b D l`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!><!><!>${_w0}<!><button class=box> </button>`)($template$1)}`],
	c3: "c3;D ;<u> </u>",
	c5: "c5,<s>first</s>"
});
_stateful_return("c6");
var rows_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_items = _client_guard($scope0_reason, 0), $ui__input_items = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const A = { content: _content_resume("c1", () => {
		_scope_id();
		_scope_reason();
		_html("<b>A</b>");
	}, $scope0_id) };
	const B = { content: _content_resume("c2", () => {
		_scope_id();
		_scope_reason();
		_html("<i>B</i>");
	}, $scope0_id) };
	_for_of(input.items, (item) => {
		const $scope2_id = _scope_id();
		_for_of(item.id.split(""), (ch) => {
			const $scope5_id = _scope_id();
			_html(`<u>${_text_mark($scope5_id, "a", ch, 0, 0, 0)}</u>`);
			_scope($scope5_id, {});
		}, 0, $scope2_id, "a", 1, 1, 1, 0, 0, "c3", $scope0_reason, 0);
		_dynamic_tag($scope2_id, "b", item.id < "b" ? A : B, {}, 2, 0, 0, 0, $scope0_reason, 0);
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope2_id, "c", 1);
		pick_default({ content: item.id < "b" ? A : B });
		_patch_child_end();
		_if(() => {
			if (item.id === "a") {
				_scope_id();
				_html("<s>first</s>");
				return 0;
			}
		}, $scope2_id, "d", 1, 0, 1, 0, 0, ["c5"], $scope0_reason, 0);
		const Box = { content: _content("c6", () => {
			const $scope4_id = _scope_id();
			_scope_reason();
			let v = item.id;
			const $return = v;
			const $valueChange2 = _patch_bind($scope4_id, "wU", _resume_scoped(function(x) {
				v = item.id + x;
			}, "c0", $scope4_id) || void 0, $scope0_reason, 0);
			_patch_let($scope4_id, "c7", v);
			_scope($scope4_id, {
				_: _scope_with_id($scope2_id),
				U: $valueChange2
			});
			_resume_branch($scope4_id);
			return $return;
		}, $scope2_id) };
		const $childScope2 = _peek_scope_id($scope2_id, "e", 2, 1);
		let box = Box.content({});
		_var($scope2_id, "f", $childScope2, "c8");
		_patch_child_end();
		_html(`<button class=box>${_text_mark($scope2_id, "h", box)}</button>${_el_mark($scope2_id, "g")}`);
		_script($scope2_id, "c9");
		!$cg__input_items && _unfilled_if() && _patch_write($scope0_id, "we", A);
		!$cg__input_items && _unfilled_if() && _patch_write($scope0_id, "wf", B);
		_scope($scope2_id, {
			M: item?.id,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			c: _existing_scope($childScope),
			e: _existing_scope($childScope2)
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "c4", $scope0_reason, 0);
	$ui__input_items && _patch_write($scope0_id, "we", A, 1);
	$ui__input_items && _patch_write($scope0_id, "wf", B, 1);
	_scope($scope0_id, {
		e: $ui__input_items && A,
		f: $ui__input_items && B
	});
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)("b%c", "b%c")};${((_w0, _w1) => `<button class=add>+</button>${_w0}${_w1}<!>`)($template, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let list = [{ id: "x" }];
	_html(`<button class=add>+</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	rows_default({ items: list });
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope2 = _peek_scope_id($scope0_id, "c", 1);
	rows_default({ items: input.items });
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", list);
	_scope($scope0_id, {
		g: list,
		b: _existing_scope($childScope),
		c: _existing_scope($childScope2)
	});
}, 1);
