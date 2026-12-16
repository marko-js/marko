// tags/list-footer.marko
var list_footer_default = _template("__tests__/tags/list-footer.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_portal_class("#list", "extra");
	_portal_resume($scope0_id, "__tests__/tags/list-footer.marko_0_#portal_resume#0/portal", 1, { "Portal:0": "#list" }, 0, "Portal:0");
	_portal_body("#list", () => {
		const $scope1_id = _scope_id();
		_html("<b>after</b>");
	}, $scope0_id, "#portal/1");
});

// footer.marko
var footer_default = _template("__tests__/footer.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	list_footer_default({});
});

// tags/todo-list.marko
var todo_list_default = _template("__tests__/tags/todo-list.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}<div id=list class=${open ? "open" : "closed"}>`);
	_for_of(open ? [1, 2] : [], (i) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", i)}</p>`);
		_scope($scope1_id, {}, "__tests__/tags/todo-list.marko", "4:4");
	}, 0, $scope0_id, "#div/1", 1, 1, 1, "</div>", 1);
	_script($scope0_id, "__tests__/tags/todo-list.marko_0");
	_scope($scope0_id, { open }, "__tests__/tags/todo-list.marko", 0, { open: "1:6" });
});

// template.marko
const $Footer_withLoadAssets = withLoadAssets(() => footer_default, "__tests__/footer.marko", flush, "ready:__tests__/footer.marko", [{ type: "idle" }]);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html>${_flush_head()}<body>`);
	todo_list_default({});
	$Footer_withLoadAssets({});
	_trailers("</body></html>");
}, 1);
