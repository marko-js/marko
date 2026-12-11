// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Tb",
	"a11",
	"a6"
]], ["a7"]];
_shells({
	a10: "a10;D%c%;<b><!>:<!></b>",
	a6: [[[["Pb", "a10"], "a1"]]],
	a11: "a11 a5;D ;<p> </p>",
	a: [$setup, "; b%;<button class=break>break</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fail = _client_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $broken__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let broken = false;
	_html(`<button class=break>break</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.fail ? boom(input.label) : "ok")}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_fail && _patch_subscribe($scope1_id, "a2");
		_unfilled_if($scope0_reason, 3) && $cg__input_label && _patch_subscribe($scope1_id, "a3");
		_patch_render($scope1_id, "a4", ((_filled_guard($scope0_reason, 2) ? " ^f" : "") + (_filled_guard($scope0_reason, 3) ? " ^g" : "")).slice(1));
		_subscribe($broken__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_fail && "a2"), $cg__input_label && "a3"), "a5");
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason(), $wi__err_message = _write_if($scope2_reason, 0);
		const $scope2_id = _scope_id();
		const $catch_content__err_message__closures = /* @__PURE__ */ new Set();
		_html(`<i>${_text_mark($scope2_id, "a", err.message, 1, 4, 0)}</i>`);
		_await($scope2_id, "b", p, (x) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "a", err.message, 1, 4, 0)}:${_text_mark($scope3_id, "b", x, 2)}</b>`);
			_subscribe(_unfilled_if() && $wi__err_message && $catch_content__err_message__closures, _scope($scope3_id, {}), "a0");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope2_id, {
			_: _scope_with_id($scope0_id),
			n: $wi__err_message && _unfilled_if($scope2_reason, 0) && $catch_content__err_message__closures
		}), "a1");
	}, 0, "a6");
	_script($scope0_id, "a7");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a8", p);
	_patch_let($scope0_id, "a9", broken);
	_scope($scope0_id, {
		f: input.fail,
		g: input.label,
		h: p,
		i: _write_if($scope0_reason, 0) && broken,
		l: $p__closures,
		j: _write_if($scope0_reason, 2) && $input_fail__closures,
		k: _write_if($scope0_reason, 3) && $input_label__closures,
		m: $broken__closures
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xf", input.fail, !_server_guard($scope0_reason, 2)), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 3)));
}, 1);
