// child.marko
const $template$1 = "<b><!>:<!></b>";
const $walks = " D%c%l";
const $setup$2 = [[], ["a1"]];
_shells({ a: "a !a1; D%c%;<b><!>:<!></b>" });
var child_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let draft = input.label;
	_html(`<b>${_text_mark($scope0_id, "b", draft)}:${_text_mark($scope0_id, "c", input.x, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</b>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a0");
	_script($scope0_id, "a1");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a2", draft);
	_scope($scope0_id, { h: draft });
});

// outer.marko
const $template = "<!><!><!>";
function boom(msg) {
	throw new Error(msg);
}
const $setup$1 = [[[
	"Ta",
	"b3",
	"b5"
]]];
_shells({
	b3: "b3;D ;<p> </p>",
	b4: "b4;b%;<!><!><!>",
	b5: [[[["Pa", "b4"]]]],
	b: [$setup$1, ";b%;<!><!><!>"],
	b2: [[
		[],
		[],
		["a>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template$1}`]
});
var outer_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $cg__input_fail = _client_guard($scope0_reason, 2), $wg__input_fail = _write_guard($scope0_reason, 2), $cg__input_p = _client_guard($scope0_reason, 1), $wi__input_fail = _write_if($scope0_reason, 2), $wg__input_fail__OR__input_label = _write_guard($scope0_reason, 0), $sg__input_p = _server_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $input_p__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html(`<p>${_text_mark($scope4_id, "a", input.fail ? boom("x") : input.label, $wg__input_fail__OR__input_label, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_fail && _patch_subscribe($scope4_id, "b8");
		_unfilled_if($scope0_reason, 3) && $cg__input_label && _patch_subscribe($scope4_id, "b9");
		_patch_render($scope4_id, "b10", ((_filled_guard($scope0_reason, 2) ? " ^e" : "") + (_filled_guard($scope0_reason, 3) ? " ^f" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope4_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			Ch: $wi__input_fail && 1,
			Ci: $wi__input_label && 1
		}), $cg__input_fail && "b8", $wg__input_fail__OR__input_label), $cg__input_label && "b9", $wg__input_fail__OR__input_label);
		$wg__input_fail__OR__input_label || _resume_branch($scope4_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.p, (x) => {
			const $scope2_id = _scope_id(), $ui__input_fail = _unfilled_if($scope0_reason, 2), $fg__input_p = _filled_guard($scope0_reason, 1);
			$fg__input_p && $ui__input_fail && _patch_write($scope2_id, "xc", x, !$sg__input_p);
			_if(() => {
				if (input.fail) {
					const $scope3_id = _scope_id();
					_set_scope_reason(_updates_from($scope0_reason, 3) << 1 | _updates_from($scope0_reason, 1) << 3);
					const $childScope = _peek_scope_id($scope3_id, "a", 0);
					child_default({
						label: input.label,
						x
					});
					_patch_child_end();
					_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "b0", $cg__input_label);
					$cg__input_p && _patch_render($scope3_id, "b1");
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope3_id, {
						_: _scope_with_id($scope2_id),
						a: _existing_scope($childScope)
					}), $cg__input_label && "b0", 0);
					_resume_branch($scope3_id);
					return 0;
				}
			}, $scope2_id, "a", 1, $wg__input_fail, 1, 0, 0, ["b2"], $scope0_reason, 2);
			$fg__input_p && $cg__input_fail && _patch_render($scope2_id, "b1", "c");
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "b6", $cg__input_fail);
			_subscribe($ui__input_fail && $input_fail__closures, _scope($scope2_id, { c: $wi__input_fail && ($ui__input_fail || _unfilled_if($scope0_reason, 1)) && x }), $cg__input_fail && "b6", $wg__input_fail);
			$wg__input_fail || _resume_branch($scope2_id);
		}, 1, 0, 0, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b7", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_p && "b7", 0);
		_resume_branch($scope1_id);
	}, 0, "b5");
	_scope($scope0_id, {
		d: input.p,
		e: input.fail,
		f: input.label,
		i: $wi__input_label && $input_label__closures,
		h: $wi__input_fail && $input_fail__closures,
		g: _write_if($scope0_reason, 1) && $input_p__closures
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.p, !$sg__input_p) && _patch_subscribers($scope0_id, "b11", "d"), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.fail, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "b12", "e"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "b13", "f"));
});

// template.marko
const $Outer_withLoadAssets = withLoadAssets(() => outer_default, "b", flush, "_b");
const $setup = [
	[],
	["c0"],
	["c>", $setup$2],
	["e>", $setup$1]
];
_shells({ c: [$setup, `;${((_w0, _w1) => ` b b/${_w0}&%b/${_w1}&b`)($walks, "b%c")};${((_w0, _w1) => `<button class=open>pend</button><button class=settle>settle</button>${_w0}<!>${_w1}<!>`)($template$1, $template)}`] });
var template_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "c", 0);
	child_default({
		x: "first",
		label: "first"
	});
	_patch_child_end();
	_set_scope_reason(8 | (_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 5 | _updates_from($scope0_reason, 3) << 7));
	const $childScope2 = _peek_scope_id($scope0_id, "e", 1);
	$Outer_withLoadAssets({
		p,
		fail: input.fail,
		label: input.label
	});
	_patch_child_end();
	_script($scope0_id, "c0");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "c1", p);
	_patch_let($scope0_id, "c2", resolve);
	_scope($scope0_id, {
		l: resolve,
		c: _existing_scope($childScope),
		e: _existing_scope($childScope2)
	});
}, 1);
