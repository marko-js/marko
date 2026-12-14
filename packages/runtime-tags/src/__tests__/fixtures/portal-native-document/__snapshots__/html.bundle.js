// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<html><head>${_flush_head()}</head><body class=dark style=color:blue><button>toggle</button>${_el_mark($scope0_id, "b")}`);
	_portal_class("body", "extra");
	_portal_style_item("body", "--x", "1");
	_trailers("</body></html>");
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		d: open,
		a: _document_body
	});
}, 1);
