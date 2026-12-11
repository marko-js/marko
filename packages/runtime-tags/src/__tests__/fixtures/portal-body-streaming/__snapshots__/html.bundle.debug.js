// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let count = 0;
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_portal_class("body", "from-main");
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#1/portal", 1);
	_portal_body("body", () => {
		const $scope1_id = _scope_id();
		_html(`<div class=modal><button class=inc>${_text_mark($scope1_id, "#text/1", count)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_try($scope1_id, "#text/2", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", resolveAfter("loaded", 1), (v) => {
				const $scope4_id = _scope_id();
				_html(`<span class=res>${_escape(v)}</span>`);
			}, 0);
		}, () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html("loading modal");
		}, void 0, "__tests__/template.marko_3*content");
		_html("</div>");
		_script($scope1_id, "__tests__/template.marko_1");
		_subscribe($count__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:8"), "__tests__/template.marko_1_count#0:3/subscribe");
	}, $scope0_id, "#portal/2");
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_await($scope5_id, "#text/0", resolveAfter("main-done", 2), (v) => {
			const $scope7_id = _scope_id();
			_html(`<p class=main-res>${_escape(v)}</p>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope6_id = _scope_id();
		_html("loading main");
	}, void 0, "__tests__/template.marko_6*content");
	_html("</main><footer>end</footer>"), _trailers("</body></html>");
	_scope($scope0_id, {
		count,
		"ClosureScopes:count/4": $count__closures
	}, "__tests__/template.marko", 0, { count: "2:6" });
	_resume_branch($scope0_id);
}, 1);
