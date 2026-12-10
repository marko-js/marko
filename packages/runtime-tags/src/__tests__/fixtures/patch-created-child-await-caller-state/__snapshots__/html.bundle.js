// tags/card.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b0"]]];
_shells({
	b0: "b0;D ;<p> </p>",
	b: [$setup, ";b%;<!><!><!>"]
});
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_scope($scope1_id, {});
	}, 1, 0, 1, 0, $scope0_reason, 0);
});

// template.marko
_shells({
	a: "a !a2; b%;<button class=toggle>toggle</button><!><!>",
	a1: [[
		["a4"],
		[],
		["a>", $setup],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}&b`)("b%c", "b%c")};${/*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<!>`)($template, $template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_p = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let n = 1;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			card_default({ promise: Promise.resolve(n) });
			_patch_child_end();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope2 = _peek_scope_id($scope1_id, "b", 1);
			card_default({ promise: input.p });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope),
				b: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	_script($scope0_id, "a2");
	$fg__input_p && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a0", "f");
	_patch_let($scope0_id, "a3", n);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.p,
		g: n
	}) || $fg__input_p && $ui__input_show && _patch_write($scope0_id, "xf", input.p, !_server_guard($scope0_reason, 1));
}, 1);
