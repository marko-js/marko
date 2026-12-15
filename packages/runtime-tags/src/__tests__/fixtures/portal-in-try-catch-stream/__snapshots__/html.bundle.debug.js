// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_portal_class("body", "tentative");
		_portal_attr("body", "data-state", "trying");
		_portal_style_item("body", "color", "red");
		_portal_resume($scope1_id, "__tests__/template.marko_1_#portal_resume#1/portal", 1);
		_portal_body("body", () => {
			const $scope4_id = _scope_id();
			_html("<div class=tentative-banner>Trying...</div>");
		}, $scope1_id, "#portal/2");
		_await($scope1_id, "#text/0", rejectAfter(new Error("boom"), 1), (v) => {
			const $scope5_id = _scope_id();
			_html(`<p>${_escape(v)}</p>`);
		}, 0);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason(), $wg__err_message = _write_guard($scope2_reason, 0), $wi__err_message = _write_if($scope2_reason, 0);
		const $scope2_id = _scope_id();
		const $catch_content__err_message__closures = new Set();
		_portal_class("body", "caught");
		_portal_attr("body", "data-state", "error");
		_portal_style_item("body", "color", "blue");
		_portal_resume($scope2_id, "__tests__/template.marko_2_#portal_resume#1/portal", 1);
		_portal_body("body", () => {
			const $scope3_id = _scope_id();
			_html(`<div class=caught-banner>${_text_mark($scope3_id, "#text/0", err.message, $wg__err_message)}</div>`);
			$wi__err_message && _subscribe($catch_content__err_message__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "9:12"), "__tests__/template.marko_3_err_message#2:5/subscribe", $wg__err_message);
		}, $scope2_id, "#portal/2");
		_html(`<p>Caught: ${_text_mark($scope2_id, "#text/0", err.message, $wg__err_message * 2)}</p>`);
		$wi__err_message && _scope($scope2_id, { "ClosureScopes:err_message/6": $catch_content__err_message__closures }, "__tests__/template.marko", "7:10");
	}, 0, "__tests__/template.marko_2*content");
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope6_id = _scope_id();
		_portal_attr("body", "data-outer", "pending");
		_portal_resume($scope6_id, "__tests__/template.marko_6_#portal_resume#1/portal", 1);
		_portal_body("body", () => {
			const $scope8_id = _scope_id();
			_html("<em>early</em>");
		}, $scope6_id, "#portal/2");
		_try($scope6_id, "#text/0", () => {
			_scope_reason();
			const $scope9_id = _scope_id();
			_await($scope9_id, "#text/0", rejectAfter(new Error("outer"), 2), (v) => {
				const $scope11_id = _scope_id();
				_html(`<span>${_escape(v)}</span>`);
			}, 0);
		}, () => {
			_scope_reason();
			const $scope10_id = _scope_id();
			_html("<span>wait</span>");
		}, void 0, "__tests__/template.marko_10*content");
	}, void 0, () => {
		_scope_reason();
		const $scope7_id = _scope_id();
		_html("<span>outer catch</span>");
	}, 0, "__tests__/template.marko_7*content");
	_html("</main>"), _trailers("</body></html>");
}, 1);
