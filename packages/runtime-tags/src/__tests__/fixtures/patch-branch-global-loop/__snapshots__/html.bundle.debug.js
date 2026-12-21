// items.ts
function itemsFor(q) {
	return [
		1,
		2,
		3
	].map((id) => ({
		id,
		label: `${q}${id}`
	}));
}

// tags/row.marko
const $template$1 = "<p> <button> </button></p>";
const $walks$1 = "D b D m";
const $setup$1 = [[], ["__tests__/tags/row.marko/effect#0"]];
_shells({ "__tests__/tags/row.marko": "__tests__/tags/row.marko !__tests__/tags/row.marko/effect#0;D b D ;<p> <button> </button></p>" });
var row_default = _template("__tests__/tags/row.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let clicks = 0;
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}<button>${_text_mark($scope0_id, "#text/2", clicks)}</button>${_el_mark($scope0_id, "#button/1")}</p>`);
	_script($scope0_id, "__tests__/tags/row.marko/effect#0");
	_patch_let($scope0_id, "__tests__/tags/row.marko/fill/clicks#1", clicks);
	_scope($scope0_id, { clicks }, "__tests__/tags/row.marko", 0, { clicks: "6:6" });
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#1": "__tests__/template.marko/shell#1; ;<div></div>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2,<p>invalid</p>",
	"__tests__/template.marko/shell#3": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	const [search, issues] = $global$1.search;
	_if(() => {
		if (issues) {
			const $scope2_id = _scope_id();
			_html("<p>invalid</p>");
			_scope($scope2_id, {}, "__tests__/template.marko", "4:2");
			return 0;
		} else {
			const $scope1_id = _scope_id();
			const items = itemsFor(search.q);
			_html("<div>");
			_for_of(items, (item) => {
				const $scope3_id = _scope_id();
				const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0);
				row_default(item);
				_patch_child_end();
				_scope($scope3_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "10:6");
			}, "id", $scope1_id, "#div/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3");
			_html(`</div>${_el_mark($scope1_id, "#div/0")}`);
			_scope($scope1_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, $scope0_page, 1, 0, 0, ["__tests__/template.marko/shell#2", "__tests__/template.marko/shell#1"]);
	_fill_global_subscribe("__tests__/template.marko/global/$global_search#0", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "PatchWrite:search_q", search?.q, 1);
	_scope($scope0_id, { search_q: _unfilled_if() && search?.q }, "__tests__/template.marko", 0, { search_q: ["search.q", "3:9"] });
}, 1);
