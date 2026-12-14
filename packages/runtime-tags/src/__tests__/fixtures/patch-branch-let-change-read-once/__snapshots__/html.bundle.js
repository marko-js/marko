// template.marko
const reads = /* @__PURE__ */ new WeakSet();
function read($global, handler) {
	if (reads.has($global)) throw new Error("A `valueChange` was read twice in one render.");
	reads.add($global);
	queueMicrotask(() => reads.delete($global));
	return handler;
}
_shells({
	a: "a;Eb%l%;<main><p>last <!></p><!></main>",
	a5: "a5 !a2; D ;<button> </button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show__OR__input_start = _unfilled_if($scope0_reason, 0), $ui__input_start = _unfilled_if($scope0_reason, 2), $uf__input_show__OR__input_start = _updates_from($scope0_reason, 0), $fg__input_start = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let last = 0;
	const onCount = _resume_scoped((next) => {
		last = next;
	}, "a0", $scope0_id);
	_html(`<main><p>last ${_text_mark($scope0_id, "a", last, 2, 0, 0)}</p>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let count = input.start;
			_html(`<button>${_text_mark($scope1_id, "b", count)}</button>${_el_mark($scope1_id, "a")}`);
			_fill_global_subscribe("a1", $scope1_id);
			_script($scope1_id, "a2");
			!_client_guard((2 | $uf__input_show__OR__input_start) << 1, 0) && _unfilled_if() && _patch_write($scope0_id, "wh", onCount);
			_patch_render($scope1_id, "a3", _filled_guard($scope0_reason, 2) && "^f", $scope0_reason, 2);
			const $countChange = read($global$1, onCount) || void 0;
			_patch_let($scope1_id, "a4", count, $countChange, $scope0_reason, 2);
			_patch_bind($scope1_id, "wf", $countChange);
			_scope($scope1_id, {
				e: count,
				_: ($scope0_page && _unfilled_if() || _write_if($scope0_reason, 2)) && _scope_with_id($scope0_id),
				f: $countChange
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a5"], $scope0_reason, 1);
	_html("</main>");
	_unfilled_if((2 | $uf__input_show__OR__input_start) << 1, 0) && _patch_write($scope0_id, "wh", onCount, 1);
	$fg__input_start && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a6", "f");
	_scope($scope0_id, {
		f: ($ui__input_show__OR__input_start || $ui__input_start || _unfilled_if()) && input.start,
		h: ($ui__input_show__OR__input_start || $ui__input_start || _unfilled_if()) && onCount
	}) || $fg__input_start && ($ui__input_show__OR__input_start || _unfilled_if()) && _patch_write($scope0_id, "xf", input.start, !_server_guard($scope0_reason, 2));
}, 1);
