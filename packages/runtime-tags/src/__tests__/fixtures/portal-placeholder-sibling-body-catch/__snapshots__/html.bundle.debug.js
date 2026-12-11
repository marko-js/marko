// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_portal_class("body", "modal-open");
		_portal_resume($scope1_id, "__tests__/template.marko_1_#portal_resume#1/portal", 1);
		_portal_body("body", () => {
			const $scope4_id = _scope_id();
			_html("<div class=pb>early</div>");
		}, $scope1_id, "#portal/2");
		_await($scope1_id, "#text/0", rejectAfter(new Error("boom"), 1), (v) => {
			const $scope5_id = _scope_id();
			_html(`<span>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_portal_class("body", "loading");
		_portal_resume($scope2_id, "__tests__/template.marko_2_#portal_resume#0/portal", 1);
		_html("<span>loading</span>");
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_portal_class("body", "errored");
		_portal_resume($scope3_id, "__tests__/template.marko_3_#portal_resume#0/portal", 1);
		_html("<span>caught</span>");
	}, "__tests__/template.marko_2*content", "__tests__/template.marko_3*content");
	_html("</main>"), _trailers("</body></html>");
}, 1);
