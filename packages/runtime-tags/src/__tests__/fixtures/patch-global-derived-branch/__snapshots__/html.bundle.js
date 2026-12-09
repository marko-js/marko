// collect.ts
function collect(global, item) {
	(global.seen ??= []).push(item);
	return item;
}
function collected(global) {
	const seen = global.seen;
	return seen?.length ? seen.splice(0).join("+") : "";
}

// template.marko
_shells({
	a: "a;D%b%;<main><!><!></main>",
	a1: "a1;D ;<p> </p>",
	a2: "a2 N=a; ;<style></style>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	_html("<main>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", collect($global$1, item), 1, (2 | _updates_from($scope0_reason, 0)) << 1, 0)}</p>`);
		_fill_global_subscribe("a0", $scope0_id, _client_guard($scope0_reason, 0));
		_scope($scope1_id, { c: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && item });
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a1", $scope0_reason, 0);
	const summary = collected($global$1);
	_if(() => {
		if (summary) {
			const $scope2_id = _scope_id();
			_html(`<style${_attr_nonce()}>${_escape_style(summary, $scope2_id, "ma", 4, 0)}</style>${_el_mark($scope2_id, "a")}`);
			_scope($scope2_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, $scope0_page, 1, 0, 0, ["a2"]);
	_html("</main>");
	_fill_global_subscribe("a3", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "wf", summary, 1);
	_scope($scope0_id, { f: _unfilled_if() && summary });
}, 1);
