// tags/counter.marko
const $template = "<button class=inc> </button>";
const $walks = " D l";
const $setup$1 = [[], ["b0"]];
_shells({ b: "b !b0; D ;<button class=inc> </button>" });
var counter_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=inc>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b1", n);
	_scope($scope0_id, { c: n });
});

// template.marko
const $Show_content__walks = "b%c";
const $Show_content__template = "<!><!><!>";
const $setup = [
	[["Pb", "a11"]],
	[],
	["c>", [[""]]],
	["d>", $setup$1]
];
_shells({
	a11: "a11;D%b%;<b><!><!></b>",
	a: [$setup, `;${((_w0, _w1) => `b%b%b/${_w0}&/${_w1}&`)($Show_content__walks, $walks)};${((_w0, _w1) => `<!><!><!>${_w0}${_w1}`)($Show_content__template, $template)}`],
	a6: "a6;D l%;<span> </span><!><!>",
	a12: "a12;D ;<em> </em>",
	a14: "a14;D ;<i> </i>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_a__OR__input_items = _server_guard($scope0_reason, 0), $wi__input_x = _write_if($scope0_reason, 4), $cg__input_x = _client_guard($scope0_reason, 4), $wg__input_a = _write_guard($scope0_reason, 2), $cg__input_a = _client_guard($scope0_reason, 2), $wg__input_value = _write_guard($scope0_reason, 5), $wg__input_x = _write_guard($scope0_reason, 4), $ui__input_a = _unfilled_if($scope0_reason, 2), $ui__input_items = _unfilled_if($scope0_reason, 3), $wi__input_items = _write_if($scope0_reason, 3), $sg__input_a = _server_guard($scope0_reason, 2), $fg__input_a = _filled_guard($scope0_reason, 2), $fg__input_x = _filled_guard($scope0_reason, 4), $cg__input_items = _client_guard($scope0_reason, 3), $wi__input_a = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $f2__closures = /* @__PURE__ */ new Set();
	const $input_x__closures = /* @__PURE__ */ new Set();
	$fg__input_a && $ui__input_items && _patch_write($scope0_id, "xg", input.a, !$sg__input_a);
	const f = _bind_resume(function() {
		return input.a;
	}, "a0", $scope0_id);
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $ui__input_x = _unfilled_if($scope0_reason, 4), $fg__input_a__OR__input_items = _filled_guard($scope0_reason, 0), $ui__input_a__OR__input_items = _unfilled_if($scope0_reason, 0), $fg__input_items = _filled_guard($scope0_reason, 3);
		$fg__input_items && _unfilled_if($scope0_reason, 2) && _patch_write($scope1_id, "xd", item, !_server_guard($scope0_reason, 3));
		const v = input.a + item;
		$fg__input_a__OR__input_items && $ui__input_x && _patch_write($scope1_id, "xf", v, !$sg__input_a__OR__input_items);
		const g = _bind_resume(function() {
			return v;
		}, "a1", $scope1_id);
		$fg__input_a__OR__input_items && $ui__input_x && _patch_write($scope1_id, "xg", g, !$sg__input_a__OR__input_items);
		_html(`<span>${_text_mark($scope1_id, "a", f(), $wg__input_a, $scope0_reason, 2)}</span>`);
		_if(() => {
			if (input.x) {
				const $scope4_id = _scope_id();
				_html(`<em>${_text_mark($scope4_id, "a", g(), _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
				_client_guard($scope0_reason, 0) && _patch_render($scope4_id, "a13");
				_scope($scope4_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope1_id) });
				return 0;
			}
		}, $scope1_id, "b", 1, $wg__input_x, 1, 0, 0, ["a12"], $scope0_reason, 4);
		$fg__input_a__OR__input_items && $cg__input_x && _patch_render($scope1_id, "a13", "g");
		$cg__input_x && _patch_render($scope1_id, "a8");
		$cg__input_a && _patch_render($scope1_id, "a9");
		_patch_render($scope1_id, "a10", ((_filled_guard($scope0_reason, 2) ? " ^g" : "") + ($fg__input_items ? " d" : "")).slice(1), $scope0_reason, 0);
		_scope($scope1_id, {
			d: $wi__input_a && $ui__input_a__OR__input_items && item,
			f: $wi__input_x && ($ui__input_x || $ui__input_a__OR__input_items) && v,
			g: $wi__input_x && ($ui__input_x || $ui__input_a__OR__input_items) && g,
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a6", $scope0_reason, 3);
	_await($scope0_id, "b", input.value, (v) => {
		const $scope3_id = _scope_id();
		_html(`<b>${_text_mark($scope3_id, "a", v, $wg__input_value, $scope0_reason, 5)}${_text_mark($scope3_id, "b", f(), $wg__input_a * 2, $scope0_reason, 2)}</b>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "a5", $cg__input_a);
		_subscribe(_unfilled_if($scope0_reason, 2) && $f2__closures, _scope($scope3_id, {}), $cg__input_a && "a5", $wg__input_a || $wg__input_value);
		$wg__input_a || $wg__input_value || _resume_branch($scope3_id);
	}, 1, 0, 1, $scope0_reason, 5);
	const Show = { content: _content("a3", ({ v }) => {
		const $scope2_id = _scope_id(), $ui__input_x2 = _unfilled_if($scope0_reason, 4);
		const $scope2_reason = _scope_reason(), $ui__v = _unfilled_if($scope2_reason, 0), $sg__v = _server_guard($scope2_reason, 0), $fg__v = _filled_guard($scope2_reason, 0);
		$fg__v && $ui__input_x2 && _patch_write($scope2_id, "xd", v, !$sg__v);
		const h = _bind_resume(function() {
			return v;
		}, "a2", $scope2_id);
		_if(() => {
			if (input.x) {
				const $scope5_id = _scope_id();
				_html(`<i>${_text_mark($scope5_id, "a", h(), _write_guard($scope2_reason, 0), $scope2_reason, 0)}</i>`);
				_client_guard($scope2_reason, 0) && _patch_render($scope5_id, "a15");
				_scope($scope5_id, { _: _write_if($scope2_reason, 0) && _scope_with_id($scope2_id) });
				return 0;
			}
		}, $scope2_id, "a", 1, $wg__input_x, 1, 0, 0, ["a14"], $scope0_reason, 4);
		$fg__v && $cg__input_x && _patch_render($scope2_id, "a15", "e");
		$cg__input_x && _patch_render($scope2_id, "a4");
		$wi__input_x && _subscribe($ui__input_x2 && $input_x__closures, _scope($scope2_id, {
			d: ($ui__input_x2 || $ui__v) && v,
			e: ($ui__input_x2 || $ui__v) && h,
			_: _scope_with_id($scope0_id)
		}), $cg__input_x && "a4", $wg__input_x) || $fg__v && $ui__input_x2 && _patch_write($scope2_id, "xe", h, !$sg__v);
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
	const $childScope = _peek_scope_id($scope0_id, "c", 0);
	Show.content({ v: input.a });
	_patch_child_end();
	const $childScope2 = _peek_scope_id($scope0_id, "d", 1);
	counter_default({});
	_patch_child_end();
	$fg__input_a && $cg__input_items && _patch_render($scope0_id, "a7", "g");
	$fg__input_x && $cg__input_items && _patch_render($scope0_id, "a8", "i");
	$fg__input_a && $cg__input_items && _patch_render($scope0_id, "a9", "k");
	_scope($scope0_id, {
		g: $wi__input_items && (_unfilled_if($scope0_reason, 0) || $ui__input_a) && input.a,
		i: $wi__input_items && ($ui__input_items || _unfilled_if($scope0_reason, 4)) && input.x,
		k: $wi__input_items && ($ui__input_items || $ui__input_a) && f,
		n: $wi__input_a && ($ui__input_a || $ui__input_items) && $f2__closures,
		m: $wi__input_x && $input_x__closures,
		c: _existing_scope($childScope),
		d: _existing_scope($childScope2)
	}) || ($fg__input_x && $ui__input_items && _patch_write($scope0_id, "xi", input.x, !_server_guard($scope0_reason, 4)), $fg__input_a && $ui__input_items && _patch_write($scope0_id, "xk", f, !$sg__input_a));
}, 1);
