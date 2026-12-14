// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<html><head><title>Portal</title>${_flush_head()}</head><body><button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_portal_class("body", "ready");
	_portal_body("body", () => {
		const $scope1_id = _scope_id();
		_html("<span>Static</span>");
	});
	forUntil(3, 0, 1, (i) => {
		const $scope2_id = _scope_id();
		_portal_body("body", () => {
			const $scope3_id = _scope_id();
			_html(`<span>${_escape(i)}</span>`);
		});
	});
	_trailers("</body></html>");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
