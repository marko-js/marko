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
const $template = "<p> <button> </button></p>";
const $walks = "D b D m";
const $setup = [[], ["b0"]];
_shells({ b: "b !b0;D b D ;<p> <button> </button></p>" });
var row_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let clicks = 0;
	_html(`<p>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}<button>${_text_mark($scope0_id, "c", clicks)}</button>${_el_mark($scope0_id, "b")}</p>`);
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b1", clicks);
	_scope($scope0_id, { g: clicks });
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: "a1; ;<div></div>",
	a2: "a2,<p>invalid</p>",
	a0: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const [search, issues] = $global().search;
	_if(() => {
		if (issues) {
			const $scope2_id = _scope_id();
			_html("<p>invalid</p>");
			_scope($scope2_id, {});
			return 0;
		} else {
			const $scope1_id = _scope_id();
			const items = itemsFor(search.q);
			_html("<div>");
			_for_of(items, (item) => {
				const $scope3_id = _scope_id();
				const $childScope = _peek_scope_id($scope3_id, "a", 0);
				row_default(item);
				_patch_child_end();
				_scope($scope3_id, { a: _existing_scope($childScope) });
			}, "id", $scope1_id, "a", 1, 1, 1, 0, 0, "a0");
			_html(`</div>${_el_mark($scope1_id, "a")}`);
			_scope($scope1_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) });
			return 1;
		}
	}, $scope0_id, "a", 1, $scope0_page, 1, 0, 0, ["a2", "a1"]);
	_fill_global_subscribe("a3", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "wd", search?.q, 1);
	_scope($scope0_id, { d: _unfilled_if() && search?.q });
}, 1);
