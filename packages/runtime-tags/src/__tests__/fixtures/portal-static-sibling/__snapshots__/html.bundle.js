// tags/list-footer.marko
var list_footer_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_portal_class("#list", "extra");
	_portal_resume($scope0_id, "c0", 1, { "S0": "#list" }, 0, "S0");
	_portal_body("#list", () => {
		_scope_id();
		_html("<b>after</b>");
	}, $scope0_id, "b");
});

// footer.marko
var footer_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	list_footer_default({});
});

// tags/todo-list.marko
var todo_list_default = _template("d", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}<div id=list class=open>`);
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", i)}</p>`);
		_scope($scope1_id, {});
	}, 0, $scope0_id, "b", 1, 1, 1, "</div>", 1);
	_script($scope0_id, "d0");
	_scope($scope0_id, { c: open });
});

// template.marko
const $Footer_withLoadAssets = withLoadAssets(() => footer_default, "a", flush, "_a", [{ type: "idle" }]);
var template_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	_html(`<html>${_flush_head()}<body>`);
	todo_list_default({});
	$Footer_withLoadAssets({});
	_trailers("</body></html>");
}, 1);
