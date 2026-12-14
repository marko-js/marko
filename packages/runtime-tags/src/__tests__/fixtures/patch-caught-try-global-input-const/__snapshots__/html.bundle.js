// template.marko
function boom() {
	throw new Error("boom");
}
const $setup = [[[
	"Ta",
	"a3",
	"a2"
]]];
_shells({
	a2: "a2",
	a3: "a3;D ;<p> </p>",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_suffix = _updates_from($scope0_reason, 0), $ui__input_suffix = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $text__closures = /* @__PURE__ */ new Set();
	const filters = $global().data.filters;
	const text = filters.label + input.suffix;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", filters.fail ? boom() : "ok", 1, 4, 0)}</p>`);
		_unfilled_if() && _patch_subscribe($scope1_id, "a1", 0, 1);
		_scope($scope1_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) });
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<div><button>${_text_mark($scope2_id, "a", text, 1, (2 | $uf__input_suffix) << 1, 0)}</button></div>`);
		_unfilled_if((2 | $uf__input_suffix) << 1, 0) && _patch_subscribe($scope2_id, "a0", _client_guard((2 | $uf__input_suffix) << 1, 0));
		_subscribe(_unfilled_if((2 | $uf__input_suffix) << 1, 0) && $text__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), _client_guard((2 | $uf__input_suffix) << 1, 0) && "a0");
	}, 0, "a2", "a3");
	_fill_global_subscribe("a4", $scope0_id);
	_patch_render($scope0_id, "a6", "f", (2 | $uf__input_suffix) << 1, 0);
	_scope($scope0_id, {
		d: ($ui__input_suffix || _unfilled_if()) && input.suffix,
		f: $ui__input_suffix && filters?.label,
		i: text,
		k: ($scope0_page || _write_if($scope0_reason, 0)) && $text__closures
	}) || ($ui__input_suffix && _patch_write($scope0_id, "xf", filters?.label), _filled_guard((2 | $uf__input_suffix) << 1, 0) && _patch_write($scope0_id, "xi", text, !_server_guard((2 | $uf__input_suffix) << 1, 0)) && _patch_subscribers($scope0_id, "a5", "i"));
}, 1);
