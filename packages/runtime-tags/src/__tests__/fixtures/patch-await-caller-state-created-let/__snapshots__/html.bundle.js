// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b7"]]];
_shells({
	b7: "b7 !b3;D l b ;<p> </p><span></span><button class=set>set</button>",
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id(), $fg__input_promise = _filled_guard($scope0_reason, 0);
		let m = x;
		let n = x;
		let s = x;
		let c = s;
		_html(`<p>${_text_mark($scope1_id, "a", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p><span></span>${_el_mark($scope1_id, "b")}<button class=set>set</button>${_el_mark($scope1_id, "c")}`);
		_script($scope1_id, "b2");
		_script($scope1_id, "b3");
		$fg__input_promise && _patch_let($scope1_id, "b4", m);
		const $nChange = _bind_resume(function(v) {
			m = v + "?";
		}, "b0", $scope1_id) || void 0;
		_patch_let($scope1_id, "b5", n, $nChange, $scope0_reason, 0);
		_patch_bind($scope1_id, "wh", $nChange);
		$fg__input_promise && _patch_let($scope1_id, "b6", s);
		_scope($scope1_id, {
			f: m,
			g: n,
			i: s,
			j: c,
			h: $nChange,
			k: _resume_scoped(function(v) {
				s = v;
			}, "b1", $scope1_id) || void 0
		});
	}, 1, 0, 1, 0, $scope0_reason, 0);
});

// template.marko
_shells({
	a: "a !a1; b%;<button class=swap>swap</button><!><!>",
	a0: [[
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
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a0"], $scope0_reason, 1);
	_script($scope0_id, "a1");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a2", p);
	_scope($scope0_id, { g: _write_if($scope0_reason, 1) && p });
}, 1);
