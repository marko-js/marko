// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b1"]]];
_shells({
	b0: "b0",
	b2: "b2,<b>static</b>",
	b1: [[[[
		"Tb",
		"b2",
		"b0"
	]]], ";D l%;<p> </p><!><!>"],
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_try($scope1_id, "b", () => {
			_scope_reason();
			_scope_id();
			_html("<b>static</b>");
		}, void 0, () => {
			_scope_reason();
			_scope_id();
			_html("err");
		}, 0, "b0", "b2");
		_scope($scope1_id, {});
	}, 1, 0, 1, $scope0_reason, 0);
});

// template.marko
_shells({
	a: "a !a0; b%;<button class=swap>swap</button><!><!>",
	a2: [[
		["a3"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({ promise: p });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a2"], $scope0_reason, 1);
	_script($scope0_id, "a0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a1", p);
	_scope($scope0_id, { g: _write_if($scope0_reason, 1) && p });
}, 1);
