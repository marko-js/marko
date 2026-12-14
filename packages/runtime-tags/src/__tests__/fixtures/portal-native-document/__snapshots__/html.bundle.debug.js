// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<html><head>${_flush_head()}</head><body class=${open ? "light" : "dark"} style=${open ? "color:red" : "color:blue"}><button>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_portal_class("body", "extra");
	_portal_style_item("body", "--x", "1");
	_trailers("</body></html>");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		open,
		"#body/0": _document_body
	}, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
