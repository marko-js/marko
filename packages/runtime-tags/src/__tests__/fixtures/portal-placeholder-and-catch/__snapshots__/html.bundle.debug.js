// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", rejectAfter(new Error("fail"), 1), (v) => {
			const $scope6_id = _scope_id();
			_html(`<span>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_portal_class("body", "loading");
		_portal_attr("body", "data-phase", "loading");
		_portal_resume($scope2_id, "__tests__/template.marko_2_#portal_resume#0/portal", 1);
		_portal_body("body", () => {
			const $scope3_id = _scope_id();
			_html("<div class=ph-banner>Loading...</div>");
		}, $scope2_id, "#portal/1");
		_html("<span>loading</span>");
	}, (err) => {
		const $scope4_reason = _scope_reason(), $wg__err_message = _write_guard($scope4_reason, 0), $wi__err_message = _write_if($scope4_reason, 0);
		const $scope4_id = _scope_id();
		const $catch_content__err_message__closures = new Set();
		_portal_class("body", "errored");
		_portal_attr("body", "data-phase", "error");
		_portal_resume($scope4_id, "__tests__/template.marko_4_#portal_resume#1/portal", 1);
		_portal_body("body", () => {
			const $scope5_id = _scope_id();
			_html(`<div class=err-banner>${_text_mark($scope5_id, "#text/0", err.message, $wg__err_message)}</div>`);
			$wi__err_message && _subscribe($catch_content__err_message__closures, _scope($scope5_id, { _: _scope_with_id($scope4_id) }, "__tests__/template.marko", "14:12"), "__tests__/template.marko_5_err_message#4:5/subscribe", $wg__err_message);
		}, $scope4_id, "#portal/2");
		_html(`<span>error: ${_text_mark($scope4_id, "#text/0", err.message, $wg__err_message * 2)}</span>`);
		$wi__err_message && _scope($scope4_id, { "ClosureScopes:err_message/6": $catch_content__err_message__closures }, "__tests__/template.marko", "13:10");
	}, "__tests__/template.marko_2*content", "__tests__/template.marko_4*content");
	_html("</main>"), _trailers("</body></html>");
}, 1);
